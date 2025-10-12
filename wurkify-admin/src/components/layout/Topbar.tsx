"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Bell, Menu, Search } from "lucide-react";
import Sidebar from "./Sidebar";
import ThemeToggle from "@/components/ui/ThemeToggle";

function toTitle(pathname: string | null): string {
  if (!pathname) return "Dashboard";
  if (pathname === "/") return "Dashboard";
  const seg = pathname.split("/")[1] || "dashboard";
  return seg.charAt(0).toUpperCase() + seg.slice(1);
}

export default function Topbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const title = useMemo(() => toTitle(pathname), [pathname]);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
        <button
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <h1 className="text-base sm:text-lg font-semibold tracking-tight">{title}</h1>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 w-[220px]">
            <Search className="h-4 w-4 text-foreground/50" />
            <input
              placeholder="Search..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-foreground/50"
            />
          </div>
          <button className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card hover:bg-muted">
            <Bell className="h-4 w-4" />
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] text-white grid place-items-center">3</span>
          </button>
          <ThemeToggle />
          <Link
            href="#"
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold"
            aria-label="Admin profile"
          >
            A
          </Link>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[260px] border-r border-border bg-sidebar">
            <Sidebar />
          </div>
        </div>
      )}
    </header>
  );
}
