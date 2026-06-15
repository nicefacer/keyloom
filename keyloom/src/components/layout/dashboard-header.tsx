"use client";

import { NotificationBell } from "@/components/dashboard/notifications/notification-bell";
import { MobileSidebar } from "@/components/layout/mobile-sidebar";
import { GlobalSearch } from "@/components/dashboard/search/global-search";
import Link from "next/link";

export function DashboardHeader({
  role,
}: {
  role: "seller" | "buyer" | "admin";
}) {
  return (
    <header className="flex h-14 items-center justify-between border-b-2 border-primary/20 bg-white/80 backdrop-blur-xl px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <MobileSidebar role={role} />
        <h2 className="text-sm font-medium text-muted-foreground capitalize lg:hidden">
          {role} Dashboard
        </h2>
        <GlobalSearch role={role} />
      </div>

      <div className="flex items-center gap-2">
        <NotificationBell />
        <Link
          href={`/dashboard/${role}/settings`}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/10 bg-white text-muted-foreground shadow-sm transition-all duration-200 hover:border-primary/20 hover:shadow-md hover:text-foreground"
        >
          <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </Link>
      </div>
    </header>
  );
}
