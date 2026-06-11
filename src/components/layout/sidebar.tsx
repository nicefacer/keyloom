"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type SidebarItem = {
  title: string;
  href: string;
  icon: string;
};

const sellerNav: SidebarItem[] = [
  { title: "Overview", href: "/dashboard/seller", icon: "H" },
  { title: "Properties", href: "/dashboard/seller/properties", icon: "P" },
  { title: "Offers", href: "/dashboard/seller/offers", icon: "O" },
  { title: "Agreements", href: "/dashboard/seller/agreements", icon: "A" },
  { title: "Payments", href: "/dashboard/seller/payments", icon: "$" },
  { title: "Messages", href: "/dashboard/seller/messages", icon: "M" },
  { title: "Beneficiaries", href: "/dashboard/seller/beneficiaries", icon: "B" },
];

const buyerNav: SidebarItem[] = [
  { title: "Overview", href: "/dashboard/buyer", icon: "H" },
  { title: "Discover", href: "/dashboard/buyer/discover", icon: "S" },
  { title: "Portfolio", href: "/dashboard/buyer/portfolio", icon: "P" },
  { title: "Payments", href: "/dashboard/buyer/payments", icon: "$" },
  { title: "Messages", href: "/dashboard/buyer/messages", icon: "M" },
  { title: "Documents", href: "/dashboard/buyer/documents", icon: "D" },
  { title: "Reputation", href: "/dashboard/buyer/reputation", icon: "R" },
];

export function Sidebar({ role }: { role: "seller" | "buyer" }) {
  const pathname = usePathname();
  const nav = role === "seller" ? sellerNav : buyerNav;

  return (
    <aside className="hidden w-64 shrink-0 border-r bg-sidebar lg:block">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">K</span>
          </div>
          <span className="text-lg font-bold tracking-tight">Keyloom</span>
        </div>

        {/* Role badge */}
        <div className="px-6 py-4">
          <span
            className={cn(
              "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
              role === "seller"
                ? "bg-primary/10 text-primary"
                : "bg-blue-500/10 text-blue-600"
            )}
          >
            {role === "seller" ? "Seller" : "Buyer"} Dashboard
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3">
          {nav.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== `/dashboard/${role}` &&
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

        {/* Bottom */}
        <div className="border-t p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-sm font-medium">
              U
            </div>
            <div className="flex-1 truncate">
              <p className="text-sm font-medium truncate">User Name</p>
              <p className="text-xs text-muted-foreground truncate">
                user@example.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
