// "use client";
// import React from "react";
// import Image from "next/image";
// import Link from "next/link";
// import clsx from "clsx";
// import {
//   Bell,
//   User,
//   Settings,
//   CreditCard,
//   Rocket,
//   LogOut,
//   MessageSquareIcon,
// } from "lucide-react";
// import { UserType } from "@/types/user";

// import ProfileMenu, {
//   MenuItem,
//   ProfileData,
// } from "@/components/shared/profileMenu/ProfileMenu";
// import Dropdown, {
//   DropdownItem,
// } from "@/components/shared/ui/dropdown/Dropdown";
// import Container from "@/components/shared/container/Container";
// import PrimaryBtn from "@/components/shared/ui/button/PrimaryBtn";

// type NavItem = {
//   href: string;
//   label: string;
//   bold?: boolean;
// };

// interface NavbarProps {
//   userType?: UserType;
//   navItems?: NavItem[];
// }

// const profile: ProfileData = {
//   name: "Md Asif Uddin",
//   role: "Chef",
//   image: "/images/profileImage/profileImg.png",
// };
// const userId = "user1";

// const profilemenuItems: MenuItem[] = [
//   {
//     icon: User,
//     label: "Your Profile",
//     onClick: () => alert("Profile clicked"),
//     href: `/home/profile/${userId}`,
//   },
//   {
//     icon: Settings,
//     label: "Settings",
//     onClick: () => alert("Settings clicked"),
//     href: `/dashboard/profile`,
//   },
//   {
//     icon: CreditCard,
//     label: "Credit",
//     onClick: () => alert("Credit clicked"),
//     href: `/dashboard/credit-referral`,
//   },
//   {
//     icon: Rocket,
//     label: "Plan and Boost",
//     onClick: () => alert("Plan clicked"),
//     href: `/dashboard/plan-boost`,
//   },
// ];

// const profileDropdown: DropdownItem[] = [
//   {
//     id: "profile-menu",
//     content: (
//       <ProfileMenu
//         profile={profile}
//         menuItems={profilemenuItems}
//         onToggleOnline={(status) => console.log("Online status:", status)}
//         logoutItem={{
//           icon: LogOut,
//           label: "Sign Out",
//           color: "text-red-600",
//           onClick: () => alert("Logged out"),
//         }}
//       />
//     ),
//   },
// ];
// const notificationDropdown: DropdownItem[] = [
//   {
//     id: "profile-menu",
//     content: (
//       <div className="w-full h-full flex justify-center items-center">
//         <h1>No Notifiction Here</h1>
//       </div>
//     ),
//   },
// ];

// const defaultLinks: Record<UserType, NavItem[]> = {
//   guest: [
//     { href: "/home", label: "হোম", bold: true },
//     { href: "/home/category", label: "কর্মী বিভাগ" },
//     { href: "/home/blog", label: "ব্লগ", bold: true },
//     { href: "/home/faqContuctUs", label: "যোগাযোগ", bold: true },
//   ],
//   worker: [
//     { href: "/home", label: "হোম", bold: true },
//     { href: "/home/category", label: "কর্মী বিভাগ" },
//     { href: "/home/jobs", label: "চাকরি" },
//     { href: "/home/blog", label: "ব্লগ", bold: true },
//   ],
//   client: [
//     { href: "/home", label: "Home" },
//     { href: "/dashboard", label: "Dashboard" },
//     { href: "/profile", label: "Profile" },
//     { href: "/settings", label: "Settings" },
//   ],
//   admin: [
//     { href: "/home", label: "Home" },
//     { href: "/dashboard", label: "Dashboard" },
//     { href: "/admin/users", label: "Users" },
//     { href: "/admin/reports", label: "Reports" },
//     { href: "/settings", label: "Settings" },
//   ],
// };

// const Navbar: React.FC<NavbarProps> = ({ userType = "guest", navItems }) => {
//   const links = navItems || defaultLinks[userType];

//   const navFontClass =
//     userType === "guest" ? "font-solaimanilipiBold" : "font-solaimanilipiBold";
//   return (
//     <header className="bg-primary sticky lg:static top-0 z-50">
//       <Container className="flex items-center justify-between py-4 lg:py-5 h-14 lg:h-20">
//         {/* Logo */}
//         <Link href="/home" className="flex-shrink-0 lg:ml-0 ml-5">
//           <Image
//             src="/logo/Logo.png"
//             width={120}
//             height={48}
//             alt="Logo"
//             className="hidden lg:block"
//             priority
//           />
//           <Image
//             src="/logo/Logo.png"
//             width={64}
//             height={28}
//             alt="Logo"
//             className="lg:hidden block"
//             priority
//           />
//         </Link>

//         {/* Navigation Links */}
//         <nav
//           className="hidden lg:flex flex-1 justify-center gap-10"
//           aria-label="Main navigation"
//         >
//           {links.map(({ href, label, bold }) => (
//             <Link
//               key={href}
//               href={href}
//               className={clsx(
//                 `${navFontClass} text-white transition-colors hover:text-gray-200`,
//                 bold ? "font-bold" : "font-normal"
//               )}
//             >
//               {label}
//             </Link>
//           ))}
//         </nav>

//         <div className="flex items-center gap-3">
//           {["worker", "client"].includes(userType) && (
//             <div className="flex gap-2 items-center">
//               <div className="" aria-label="Notifications">
//                 <Dropdown
//                   label={
//                     <div className="relative w-10 h-10 lg:flex hidden items-center justify-center bg-white rounded-full shadow-sm hover:shadow-md transition">
//                       <Bell className="w-5 h-5 text-primary" />
//                       <span className="absolute top-2 right-2 h-2 w-2 bg-red-600 rounded-full" />
//                     </div>
//                   }
//                   // triggerClassName="pb-1"
//                   showTriggerIcon={false}
//                   labelClass="border-none mb-1"
//                   menuItems={notificationDropdown}
//                   position="bottom-right"
//                 />
//               </div>
//               <Link
//                 href="/home/messages"
//                 className="relative w-10 h-10 lg:flex hidden items-center justify-center bg-white rounded-full shadow-sm hover:shadow-md transition"
//                 aria-label="Messages"
//               >
//                 <MessageSquareIcon className="w-5 h-5 text-primary" />
//                 <span className="absolute top-2 right-2 h-2 w-2 bg-red-600 rounded-full" />
//               </Link>
//               <div className="lg:block hidden">
//                 <Dropdown
//                   label={
//                     <div className="relative">
//                       <Image
//                         src={profile.image}
//                         alt="avatar"
//                         width={40}
//                         height={40}
//                         className="rounded-full bg-slate-500 object-cover"
//                       />
//                       <span className="absolute bottom-[2px] right-0 size-3 rounded-full border-[2px] border-white bg-green-500"></span>
//                     </div>
//                   }
//                   // triggerClassName="pb-1"
//                   showTriggerIcon={false}
//                   labelClass="border-none mb-1"
//                   menuItems={profileDropdown}
//                   position="bottom-right"
//                 />
//               </div>
//             </div>
//           )}
//           {/* Guest → auth buttons */}
//           {userType === "guest" && (
//             <div className="hidden lg:flex gap-3">
//               <PrimaryBtn
//                 size="md"
//                 className="bg-primary hover:bg-white text-white hover:text-primary border-white transition"
//               >
//                 লগইন
//               </PrimaryBtn>
//               <PrimaryBtn
//                 size="md"
//                 className="bg-white text-primary font-solaimanilipiBold hover:bg-gray-100 transition"
//               >
//                 রেজিস্ট্রেশন
//               </PrimaryBtn>
//             </div>
//           )}
//         </div>
//       </Container>
//     </header>
//   );
// };

// export default Navbar;

"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import {
  Bell,
  User,
  Settings,
  CreditCard,
  Rocket,
  LogOut,
  MessageSquareIcon,
} from "lucide-react";
import { UserType } from "@/types/user";

import ProfileMenu, {
  MenuItem,
  ProfileData,
} from "@/components/shared/profileMenu/ProfileMenu";
import Dropdown, {
  DropdownItem,
} from "@/components/shared/ui/dropdown/Dropdown";
import Container from "@/components/shared/container/Container";
import PrimaryBtn from "@/components/shared/ui/button/PrimaryBtn";
import { useRouter } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
  bold?: boolean;
};

interface NavbarProps {
  userType?: UserType;
  navItems?: NavItem[];
}

const profile: ProfileData = {
  name: "Md Asif Uddin",
  role: "Chef",
  image: "/images/profileImage/profileImg.png",
};
const userId = "user1";
const profilemenuItems: MenuItem[] = [
  {
    icon: User,
    label: "Your Profile",
    href: `/home/profile/${userId}`,
  },
  {
    icon: Settings,
    label: "Settings",
    href: `/dashboard/profile`,
  },
  {
    icon: CreditCard,
    label: "Credit",
    href: `/dashboard/credit-referral`,
  },
  {
    icon: Rocket,
    label: "Plan and Boost",
    href: `/dashboard/plan-boost`,
  },
];

const notificationDropdown: DropdownItem[] = [
  {
    id: "profile-menu",
    content: (
      <div className="w-full h-full flex justify-center items-center">
        <h1>No Notification Here</h1>
      </div>
    ),
  },
];

const defaultLinks: Record<UserType, NavItem[]> = {
  guest: [
    { href: "/home", label: "হোম", bold: true },
    { href: "/home/category", label: "কর্মী বিভাগ" },
    { href: "/home/blog", label: "ব্লগ", bold: true },
    { href: "/home/faqContuctUs", label: "যোগাযোগ", bold: true },
  ],
  worker: [
    { href: "/home", label: "হোম", bold: true },
    { href: "/home/category", label: "কর্মী বিভাগ" },
    { href: "/home/jobs", label: "চাকরি" },
    { href: "/home/blog", label: "ব্লগ", bold: true },
  ],
  client: [
    { href: "/home", label: "Home" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/profile", label: "Profile" },
    { href: "/settings", label: "Settings" },
  ],
  admin: [
    { href: "/home", label: "Home" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/admin/users", label: "Users" },
    { href: "/admin/reports", label: "Reports" },
    { href: "/settings", label: "Settings" },
  ],
};

const Navbar: React.FC<NavbarProps> = ({ userType = "guest", navItems }) => {
  const links = navItems || defaultLinks[userType];
  const router = useRouter();
  const profileDropdown: DropdownItem[] = [
    {
      id: "profile-menu",
      content: (
        <ProfileMenu
          profile={profile}
          menuItems={profilemenuItems}
          onToggleOnline={(status) => console.log("Online status:", status)}
          logoutItem={{
            icon: LogOut,
            label: "Sign Out",
            color: "text-red-600",
            onClick: () => router.push("/home/login"),
          }}
        />
      ),
    },
  ];

  const navFontClass =
    userType === "guest" ? "font-solaimanilipiBold" : "font-solaimanilipiBold";
  return (
    <header className="bg-primary sticky lg:static top-0 z-50">
      <Container className="flex items-center justify-between py-4 lg:py-5 h-14 lg:h-20">
        {/* Logo */}
        <Link href="/home" className="flex-shrink-0 lg:ml-0 ml-5">
          <Image
            src="/logo/Logo.png"
            width={120}
            height={48}
            alt="Logo"
            className="hidden lg:block"
            priority
          />
          <Image
            src="/logo/Logo.png"
            width={64}
            height={28}
            alt="Logo"
            className="lg:hidden block"
            priority
          />
        </Link>

        {/* Navigation Links */}
        <nav
          className="hidden lg:flex flex-1 justify-center gap-10"
          aria-label="Main navigation"
        >
          {links.map(({ href, label, bold }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                `${navFontClass} text-white transition-colors hover:text-gray-200`,
                bold ? "font-bold" : "font-normal"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {["worker", "client"].includes(userType) && (
            <div className="flex gap-2 items-center">
              <div className="" aria-label="Notifications">
                <Dropdown
                  label={
                    <div className="relative w-10 h-10 lg:flex hidden items-center justify-center bg-white rounded-full shadow-sm hover:shadow-md transition">
                      <Bell className="w-5 h-5 text-primary" />
                      <span className="absolute top-2 right-2 h-2 w-2 bg-red-600 rounded-full" />
                    </div>
                  }
                  // triggerClassName="pb-1"
                  showTriggerIcon={false}
                  labelClass="border-none mb-1"
                  menuItems={notificationDropdown}
                  position="bottom-right"
                />
              </div>
              <Link
                href="/home/messages"
                className="relative w-10 h-10 lg:flex hidden items-center justify-center bg-white rounded-full shadow-sm hover:shadow-md transition"
                aria-label="Messages"
              >
                <MessageSquareIcon className="w-5 h-5 text-primary" />
                <span className="absolute top-2 right-2 h-2 w-2 bg-red-600 rounded-full" />
              </Link>
              <div className="lg:block hidden">
                <Dropdown
                  label={
                    <div className="relative">
                      <Image
                        src={profile.image}
                        alt="avatar"
                        width={40}
                        height={40}
                        className="rounded-full bg-slate-500 object-cover"
                      />
                      <span className="absolute bottom-[2px] right-0 size-3 rounded-full border-[2px] border-white bg-green-500"></span>
                    </div>
                  }
                  // triggerClassName="pb-1"
                  showTriggerIcon={false}
                  labelClass="border-none mb-1"
                  menuItems={profileDropdown}
                  position="bottom-right"
                />
              </div>
            </div>
          )}
          {/* Guest → auth buttons */}
          {userType === "guest" && (
            <div className="hidden lg:flex gap-3">
              <PrimaryBtn
                size="md"
                className="bg-primary hover:bg-white text-white hover:text-primary border-white transition"
              >
                লগইন
              </PrimaryBtn>
              <PrimaryBtn
                size="md"
                className="bg-white text-primary font-solaimanilipiBold hover:bg-gray-100 transition"
              >
                রেজিস্ট্রেশন
              </PrimaryBtn>
            </div>
          )}
        </div>
      </Container>
    </header>
  );
};

export default Navbar;
