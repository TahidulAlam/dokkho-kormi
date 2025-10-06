/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";
import React, { useState } from "react";
import Navbar from "./homeLayout/navbar/Navbar";
import Footer from "../shared/footer/Footer";
import Sidebar from "./homeLayout/sidebar/sidebar";

import {
  Home,
  Settings,
  User,
  Bell,
  Mail,
  CreditCard,
  Shield,
  LogOut,
} from "lucide-react";
import { GrDashboard } from "react-icons/gr";
import { CgProfile } from "react-icons/cg";
import { UserType } from "@/types/user";

export interface HomeLayoutProps {
  userType?: UserType;
  children: React.ReactNode;
}

export interface SidebarSection {
  id: string;
  title?: string;
  items: SidebarItem[];
}

export interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  href?: string;
  badge?: number;
  onClick?: () => void;
}

const HomeLayout: React.FC<HomeLayoutProps> = ({
  userType = "client",
  children,
}) => {
  const [activeItem, setActiveItem] = useState("dashboard");

  interface LayoutConfig {
    sidebar: SidebarSection[];
    navbar: { href: string; label: string; bold?: boolean }[];
    role: string;
  }

  const layoutConfig: Record<UserType, LayoutConfig> = {
    admin: {
      sidebar: [
        {
          id: "navigation",
          items: [
            { id: "home", label: "Home", icon: Home, href: "/home" },
            {
              id: "dashboard",
              label: "Dashboard",
              icon: GrDashboard,
              href: "/dashboard",
            },
          ],
        },
        {
          id: "management",
          title: "MANAGEMENT",
          items: [
            {
              id: "users",
              label: "Manage Users",
              icon: User,
              href: "/admin/users",
            },
            {
              id: "reports",
              label: "Reports",
              icon: CreditCard,
              href: "/admin/reports",
            },
          ],
        },
        {
          id: "system",
          title: "SYSTEM",
          items: [
            {
              id: "security",
              label: "Security",
              icon: Shield,
              href: "/admin/security",
            },
            {
              id: "notifications",
              label: "Notifications",
              icon: Bell,
              href: "/admin/notifications", // Added missing href
              badge: 3,
            },
          ],
        },
        {
          id: "account",
          items: [
            {
              id: "logout",
              label: "Logout",
              icon: LogOut,
              onClick: () => {
                console.log("Logging out...");
                // Add actual logout logic here
              },
            },
          ],
        },
      ],
      navbar: [
        { href: "/home", label: "হোম", bold: false },
        { href: "/home/category", label: "কর্মী বিভাগ", bold: false },
        { href: "/home/blog", label: "ব্লগ", bold: false },
        { href: "/home/faqContuctUs", label: "যোগাযোগ", bold: false },
      ],
      role: "Admin",
    },
    client: {
      sidebar: [
        {
          id: "navigation",
          items: [
            { id: "home", label: "Home", icon: Home, href: "/home" },
            {
              id: "dashboard",
              label: "Dashboard",
              icon: GrDashboard,
              href: "/dashboard",
            },
          ],
        },
        {
          id: "profile",
          title: "ACCOUNT",
          items: [
            {
              id: "profile",
              label: "Profile",
              icon: CgProfile,
              href: "/profile",
            },
          ],
        },
        {
          id: "settings",
          title: "SETTINGS",
          items: [
            {
              id: "settings",
              label: "Settings",
              icon: Settings,
              href: "/settings",
            },
          ],
        },
        {
          id: "account",
          items: [
            {
              id: "logout",
              label: "Logout",
              icon: LogOut,
              onClick: () => {
                console.log("Logging out...");
                // Add actual logout logic here
              },
            },
          ],
        },
      ],
      navbar: [
        { href: "/home", label: "হোম", bold: false },
        { href: "/home/category", label: "কর্মী বিভাগ", bold: false },
        { href: "/home/blog", label: "ব্লগ", bold: false },
        { href: "/home/faqContuctUs", label: "যোগাযোগ", bold: false },
      ],
      role: "Client",
    },
    worker: {
      sidebar: [
        {
          id: "guest-nav",
          items: [
            { id: "home", label: "হোম", icon: Home, href: "/home" },
            {
              id: "category",
              label: "কর্মী বিভাগ",
              icon: User,
              href: "/home/category",
            },
            { id: "blog", label: "ব্লগ", icon: Mail, href: "/home/blog" },
            {
              id: "contact",
              label: "যোগাযোগ",
              icon: Settings,
              href: "/home/faqContuctUs",
            },
          ],
        },
      ],
      navbar: [
        { href: "/home", label: "হোম", bold: true },
        { href: "/home/category", label: "কর্মী বিভাগ", bold: false },
        { href: "/home/blog", label: "ব্লগ", bold: true },
        { href: "/home/faqContuctUs", label: "যোগাযোগ", bold: true },
      ],
      role: "Worker", // Changed from "Guest" to "Worker"
    },
    guest: {
      sidebar: [
        {
          id: "guest-nav",
          items: [
            { id: "home", label: "হোম", icon: Home, href: "/home" },
            {
              id: "category",
              label: "কর্মী বিভাগ",
              icon: User,
              href: "/home/category",
            },
            { id: "blog", label: "ব্লগ", icon: Mail, href: "/home/blog" },
            {
              id: "contact",
              label: "যোগাযোগ",
              icon: Settings,
              href: "/home/faqContuctUs",
            },
          ],
        },
      ],
      navbar: [
        { href: "/home", label: "হোম", bold: true },
        { href: "/home/category", label: "কর্মী বিভাগ", bold: false },
        { href: "/home/blog", label: "ব্লগ", bold: true },
        { href: "/home/faqContuctUs", label: "যোগাযোগ", bold: true },
      ],
      role: "Guest",
    },
  };

  // Validate userType and fallback to guest if invalid
  const safeUserType: UserType = [
    "admin",
    "client",
    "worker",
    "guest",
  ].includes(userType)
    ? (userType as UserType)
    : "guest";

  const config = layoutConfig[safeUserType];

  const user = {
    name: "Tahid Ahmed",
    role: config.role,
    avatar: "/profileImage/image1.png",
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar navItems={config.navbar} userType={safeUserType} />
      <div className="flex flex-1">
        <Sidebar
          sections={config.sidebar}
          activeItemId={activeItem}
          onItemClick={(itemId, item) => {
            setActiveItem(itemId);
            if (item.onClick) {
              item.onClick();
            }
          }}
          user={user}
          showProfile={true}
          variant="default"
          hideOnDesktop={false}
        />

        {/* Main content */}
        <main className="flex-1  overflow-auto">{children}</main>
      </div>
      <Footer />
    </div>
  );
};

export default HomeLayout;
