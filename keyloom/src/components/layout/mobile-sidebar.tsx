"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavItem = { title: string; href: string; icon: string };

const sellerNav: NavItem[] = [
  { title: "Overview", href: "/dashboard/seller", icon: "H" },
  { title: "Properties", href: "/dashboard/seller/properties", icon: "P" },
  { title: "Offers", href: "/dashboard/seller/offers", icon: "O" },
  { title: "Agreements", href: "/dashboard/seller/agreements", icon: "A" },
  { title: "Payments", href: "/dashboard/seller/payments", icon: "$" },
  { title: "Messages", href: "/dashboard/seller/messages", icon: "M" },
  { title: "Beneficiaries", href: "/dashboard/seller/beneficiaries", icon: "B" },
  { title: "Settings", href: "/dashboard/seller/settings", icon: "G" },
];

const buyerNav: NavItem[] = [
  { title: "Overview", href: "/dashboard/buyer", icon: "H" },
  { title: "Discover", href: "/dashboard/buyer/discover", icon: "S" },
  { title: "Portfolio", href: "/dashboard/buyer/portfolio", icon: "P" },
  { title: "Payments", href: "/dashboard/buyer/payments", icon: "$" },
  { title: "Messages", href: "/dashboard/buyer/messages", icon: "M" },
  { title: "Documents", href: "/dashboard/buyer/documents", icon: "D" },
  { title: "Reputation", href: "/dashboard/buyer/reputation", icon: "R" },
  { title: "Settings", href: "/dashboard/buyer/settings", icon: "G" },
];

const adminNav: NavItem[] = [
  { title: "Overview", href: "/dashboard/admin", icon: "H" },
  { title: "Users", href: "/dashboard/admin/users", icon: "U" },
  { title: "Properties", href: "/dashboard/admin/properties", icon: "P" },
  { title: "Agreements", href: "/dashboard/admin/agreements", icon: "A" },
];

export function MobileSidebar({ role }: { role: "seller" | "buyer" | "admin" }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const nav =
    role === "admin" ? adminNav : role === "seller" ? sellerNav : buyerNav;

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen(true)}
        className="flex h-9 w-9 items-center justify-center rounded-lg border bg-card text-muted-foreground"
        aria-label="Open menu"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/50"
            onClick={() => setOpen(false)}
          />

          {/* Drawer */}
          <div className="fixed inset-y-0 left-0 z-50 w-72 bg-sidebar shadow-xl">
            <div className="flex h-full flex-col">
              <div className="flex h-16 items-center justify-between border-b px-6">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                    <span className="text-sm font-bold text-primary-foreground">
                      K
                    </span>
                  </div>
                  <span className="text-lg font-bold tracking-tight">
                    Keyloom
                  </span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="text-muted-foreground"
                  aria-label="Close menu"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <nav className="flex-1 space-y-1 overflow-y-auto p-3">
                {nav.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== `/dashboard/${role}` &&
                      pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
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
            </div>
          </div>
        </>
      )}
    </div>
  );
}
