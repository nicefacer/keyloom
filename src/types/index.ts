import { UserRole } from "@prisma/client";

// Extend Auth.js types to include role
declare module "next-auth" {
  interface User {
    role?: UserRole;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: UserRole;
      image?: string;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: UserRole;
  }
}

// Common types used across the app
export type NavItem = {
  title: string;
  href: string;
  icon?: string;
  badge?: string;
};

export type DashboardConfig = {
  sidebarNav: NavItem[];
};
