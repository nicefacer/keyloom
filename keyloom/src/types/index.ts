// Extend Auth.js types to include role
import "next-auth";

declare module "next-auth" {
  interface User {
    role?: string;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: string;
      image?: string;
    };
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
