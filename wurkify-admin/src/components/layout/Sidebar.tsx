"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Calendar,
  CreditCard,
  BarChart3,
  MessageSquareWarning,
  Settings,
} from "lucide-react";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/organizers", label: "Organizers", icon: Users },
  { href: "/seekers", label: "Seekers", icon: Users },
  { href: "/events", label: "Events", icon: Calendar },
  { href: "/payments", label: "Payments", icon: CreditCard },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/chats", label: "Chats", icon: MessageSquareWarning },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="h-dvh flex w-[260px] flex-col gap-2 p-4">
      <div className="flex items-center gap-2 px-2 py-3">
        <div className="h-8 w-8 rounded-md bg-primary/10 grid place-items-center text-primary font-bold">W</div>
        <div className="font-semibold">Wurkify Admin</div>
      </div>
      <nav className="mt-2 flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition border border-transparent ${
                active
                  ? "bg-primary text-white"
                  : "text-foreground/75 hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-lg bg-muted p-3 text-xs text-foreground/70">
        <div className="font-medium mb-1">Quick tips</div>
        Use the sidebar to navigate across the Wurkify admin.
      </div>
    </div>
  );
}
