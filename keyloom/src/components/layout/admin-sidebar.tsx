"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const adminNav = [
  { title: "Overview", href: "/dashboard/admin", icon: "H" },
  { title: "Users", href: "/dashboard/admin/users", icon: "U" },
  { title: "Properties", href: "/dashboard/admin/properties", icon: "P" },
  { title: "Agreements", href: "/dashboard/admin/agreements", icon: "A" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r bg-sidebar lg:block">
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">K</span>
          </div>
          <span className="text-lg font-bold tracking-tight">Keyloom</span>
        </div>

        <div className="px-6 py-4">
          <span className="inline-flex items-center rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-600">
            Admin Dashboard
          </span>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {adminNav.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard/admin" &&
                pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-muted text-xs font-bold">
                  {item.icon}
                </span>
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="border-t p-4">
          <div className="space-y-2">
            <Link
              href="/dashboard/seller"
              className="block text-xs text-muted-foreground hover:text-foreground"
            >
              Switch to Seller
            </Link>
            <Link
              href="/dashboard/buyer"
              className="block text-xs text-muted-foreground hover:text-foreground"
            >
              Switch to Buyer
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
