/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Container from "@/components/shared/container/Container";
import Sidebar from "../../home/homeLayout/sidebar/sidebar";
import Navbar from "@/components/home/homeLayout/navbar/Navbar";
import Footer from "@/components/shared/footer/Footer";
import { Contact, HomeIcon, LogOut, MessageCircle, Rocket } from "lucide-react";
import { MdEmail, MdPayment } from "react-icons/md";
import { BiCreditCard, BiTransfer } from "react-icons/bi";
import { BsPass } from "react-icons/bs";
import { DashboardLayoutProps } from "@/types/layout";
import {
  SidebarSection,
  SidebarItem,
} from "@/types/dashboardTypes/DashboardSidebarTypes";
import { UserType } from "@/types/user";
import { getUserData } from "@/services/profileService";
import { UserData } from "@/types/profile";

interface LayoutConfig {
  sidebar: SidebarSection[];
  navbar: { href: string; label: string; bold?: boolean }[];
  role: string;
}

type UserDataResponse = UserData & { userType: string };

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  userType = "worker",
  children,
}) => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [userId, setUserId] = useState<string | null>(null);
  const [userData, setUserData] = useState<UserDataResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const params = useParams();

  useEffect(() => {
    const fetchUserIdAndUserData = async () => {
      try {
        setLoading(true);
        setError(null);

        let extractedUserId: string | null = null;

        if (params?.userId) {
          extractedUserId = params.userId as string;
        } else if (params?.id) {
          extractedUserId = params.id as string;
        }

        setUserId(extractedUserId);

        // If we have a userId, fetch user data
        if (extractedUserId) {
          const userDataResponse = await getUserData(extractedUserId);
          setUserData(userDataResponse);
        }
      } catch (err) {
        console.error("Error fetching user data:", err);
        setError("User not found");
      } finally {
        setLoading(false);
      }
    };

    fetchUserIdAndUserData();
  }, [params]);

  // Show loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6">
        <div className="text-red-500 text-lg mb-4">{error}</div>
        {userId && <div className="text-gray-600">User ID: {userId}</div>}
      </div>
    );
  }

  const layoutConfig: Record<UserType, LayoutConfig> = {
    admin: {
      sidebar: [
        {
          id: "navigation",
          items: [
            {
              id: "dashboard",
              label: "Dashboard",
              icon: HomeIcon,
              href: "/dashboard",
            },
          ],
        },
        {
          id: "payment",
          title: "Payment and Subscription",
          items: [
            {
              id: "payment-system",
              label: "Payment System",
              icon: MdPayment,
              href: userId
                ? `/dashboard/payment-system/${userId}`
                : "/dashboard/payment-system",
            },
            {
              id: "credit-referral",
              label: "Credit & Referral",
              icon: BiCreditCard,
              href: "/dashboard/credit-referral",
            },
            {
              id: "transaction-history",
              label: "Transaction History",
              icon: BiTransfer,
              href: "/dashboard/transaction-history",
            },
          ],
        },
        {
          id: "settings",
          title: "USER SETTINGS",
          items: [
            {
              id: "contact-info",
              label: "Contact Info",
              icon: Contact,
              href: "/dashboard/contact-info",
            },
            {
              id: "password-security",
              label: "Password & Security",
              icon: BsPass,
              href: "/dashboard/password-security",
            },
          ],
        },
        {
          id: "notifications",
          title: "NOTIFICATIONS",
          items: [
            {
              id: "messages",
              label: "Messages",
              icon: MessageCircle,
              badge: 3,
              href: "/dashboard/messages",
            },
            {
              id: "email-notifications",
              label: "Email Notifications",
              icon: MdEmail,
              href: "/dashboard/email-notifications",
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
                console.log("Admin logging out...");
              },
            },
          ],
        },
      ],
      navbar: [
        { href: "/home", label: "Home" },
        { href: "/dashboard", label: "Dashboard" },
        { href: "/admin/users", label: "Manage Users" },
        { href: "/admin/reports", label: "Reports" },
        { href: "/settings", label: "Settings" },
      ],
      role: "Admin",
    },
    client: {
      sidebar: [
        {
          id: "navigation",
          items: [
            {
              id: "dashboard",
              label: "Dashboard",
              icon: HomeIcon,
              href: "/dashboard",
            },
          ],
        },
        {
          id: "payment",
          title: "Payment and Subscription",
          items: [
            {
              id: "payment-system",
              label: "Payment System",
              icon: MdPayment,
              href: userId
                ? `/dashboard/payment-system/${userId}`
                : "/dashboard/payment-system",
            },
            {
              id: "credit-referral",
              label: "Credit & Referral",
              icon: BiCreditCard,
              href: "/dashboard/credit-referral",
            },
            {
              id: "transaction-history",
              label: "Transaction History",
              icon: BiTransfer,
              href: "/dashboard/transaction-history",
            },
          ],
        },
        {
          id: "settings",
          title: "USER SETTINGS",
          items: [
            {
              id: "contact-info",
              label: "Contact Info",
              icon: Contact,
              href: "/dashboard/contact-info",
            },
            {
              id: "password-security",
              label: "Password & Security",
              icon: BsPass,
              href: "/dashboard/password-security",
            },
          ],
        },
        {
          id: "notifications",
          title: "NOTIFICATIONS",
          items: [
            {
              id: "messages",
              label: "Messages",
              icon: MessageCircle,
              // badge: 3,
              href: "/dashboard/messages",
            },
            {
              id: "email-notifications",
              label: "Email Notify",
              icon: MdEmail,
              href: "/dashboard/email-notifications",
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
                console.log("Client logging out...");
              },
            },
          ],
        },
      ],
      navbar: [
        { href: "/home", label: "Home" },
        { href: "/dashboard", label: "Dashboard" },
        { href: "/profile", label: "Profile" },
        { href: "/settings", label: "Settings" },
      ],
      role: "Client",
    },
    worker: {
      sidebar: [
        {
          id: "navigation",
          items: [
            {
              id: "dashboard",
              label: "Dashboard",
              icon: HomeIcon,
              href: "/dashboard",
            },
          ],
        },
        {
          id: "payment",
          title: "Payment and Subscription",
          items: [
            {
              id: "payment-system",
              label: "Payment System",
              icon: MdPayment,
              href: userId
                ? `/dashboard/payment-system/${userId}`
                : "/dashboard/payment-system",
            },
            {
              id: "plan-boost",
              label: "Plan & Boost",
              icon: Rocket,
              href: userId
                ? `/dashboard/plan-boost/${userId}`
                : "/dashboard/plan-boost",
            },
            {
              id: "transaction-history",
              label: "Transaction History",
              icon: BiTransfer,
              href: "/dashboard/transaction-history",
            },
          ],
        },
        {
          id: "settings",
          title: "USER SETTINGS",
          items: [
            {
              id: "contact-info",
              label: "Contact Info",
              icon: Contact,
              href: "/dashboard/contact-info",
            },
            {
              id: "profile",
              label: "Profile",
              icon: Contact,
              href: "/dashboard/profile",
            },
            {
              id: "password-security",
              label: "Password & Security",
              icon: BsPass,
              href: "/dashboard/password-security",
            },
          ],
        },
        {
          id: "notifications",
          title: "NOTIFICATIONS",
          items: [
            {
              id: "messages",
              label: "Messages",
              icon: MessageCircle,
              // badge: 3,
              href: "/dashboard/messages",
            },
            {
              id: "email-notifications",
              label: "Email Notify",
              icon: MdEmail,
              href: "/dashboard/email-notifications",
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
                console.log("Worker logging out...");
              },
            },
          ],
        },
      ],
      navbar: [
        { href: "/home", label: "হোম", bold: true },
        { href: "/dashboard", label: "ড্যাশবোর্ড", bold: true },
        { href: "/home/category", label: "কর্মী বিভাগ", bold: false },
        { href: "/home/blog", label: "ব্লগ", bold: true },
      ],
      role: "Worker",
    },
    guest: {
      sidebar: [
        {
          id: "navigation",
          items: [
            {
              id: "dashboard",
              label: "Dashboard",
              icon: HomeIcon,
              href: "/dashboard",
            },
          ],
        },
        {
          id: "settings",
          title: "USER SETTINGS",
          items: [
            {
              id: "contact-info",
              label: "Contact Info",
              icon: Contact,
              href: "/dashboard/contact-info",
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
                console.log("Guest logging out...");
              },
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

  const safeUserType: UserType = [
    "admin",
    "client",
    "worker",
    "guest",
  ].includes(userType as UserType)
    ? (userType as UserType)
    : "guest";

  const config = layoutConfig[safeUserType];

  const user = {
    name:
      (userData as any)?.name ||
      (userData as any)?.fullName ||
      (userData as any)?.firstName ||
      "Tahid Ahmed",
    role: config.role,
    avatar: "/profileImage/image1.png",
  };

  const handleItemClick = (itemId: string, item: SidebarItem) => {
    setActiveSection(itemId);

    if (item.onClick) {
      item.onClick();
    }
  };

  return (
    <div className="flex flex-col bg-gray-50">
      <Navbar navItems={config.navbar} userType={safeUserType} />
      <Container className="lg:mt-14 mt-0">
        <div className="flex flex-1 gap-5">
          <Sidebar
            sections={config.sidebar}
            activeItemId={activeSection}
            onItemClick={handleItemClick}
            user={user}
            showProfile={true}
            variant="default"
            showActiveIndicator={true}
            hideOnDesktop={true}
            header={<div className="font-bold text-lg">Dashboard</div>}
            className="h-screen sticky top-0 overflow-y-auto"
          />

          <main className="flex-1 p-5 lg:rounded-2xl lg:border lg:border-dashed lg:border-strok bg-white">
            {children}
          </main>
        </div>
      </Container>

      <Footer />
    </div>
  );
};

export default DashboardLayout;
