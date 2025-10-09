import React, { useState } from "react";
import Image from "next/image";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

// Types
export interface ProfileData {
  name: string;
  role: string;
  image: string;
}

export interface MenuItem {
  icon: React.ElementType;
  label: string;
  color?: string;
  content?: React.ReactNode;
  onClick?: () => void;
  href?: string;
}

export interface ProfileMenuProps {
  profile: ProfileData;
  menuItems: MenuItem[];
  logoutItem?: MenuItem; // optional logout action
  online?: boolean;
  onToggleOnline?: (state: boolean) => void;
}

const ProfileMenu: React.FC<ProfileMenuProps> = ({
  profile,
  menuItems,
  logoutItem = { icon: LogOut, label: "Logout", color: "text-red-600" },
  online = true,
  onToggleOnline,
}) => {
  const [isOnline, setIsOnline] = useState(online);
  const router = useRouter();
  const handleToggle = () => {
    const newState = !isOnline;
    setIsOnline(newState);
    onToggleOnline?.(newState);
  };
  const handleNavigation = (href: string) => {
    router.push(href);
  };
  return (
    <div className="w-80 rounded-2xl p-4 font-sans">
      {/* Profile Header */}
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 rounded-full overflow-hidden mr-3 relative">
          <Image
            src={profile.image}
            alt={profile.name}
            fill
            className="object-cover"
            sizes="48px"
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            {profile.name}
          </h3>
          <p className="text-sm text-gray-500">{profile.role}</p>
        </div>
      </div>

      {/* Online Status */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-lg font-medium text-gray-900">
          {isOnline ? "Online" : "Offline"}
        </span>
        <button
          onClick={handleToggle}
          className={`w-12 h-6 rounded-full transition-colors duration-200 ${
            isOnline ? "bg-green-500" : "bg-gray-300"
          } relative`}
        >
          <div
            className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 ${
              isOnline ? "translate-x-6" : "translate-x-0.5"
            }`}
          />
        </button>
      </div>

      {/* Menu Items */}
      <div className="space-y-2 mb-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              // onClick={item.onClick}
              onClick={() =>
                item.href ? handleNavigation(item.href!) : item.onClick?.()
              }
              className="flex items-center w-full text-left p-2 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <Icon
                className={`w-5 h-5 mr-3 ${item.color ?? "text-green-600"}`}
              />
              <span className="text-base text-gray-900">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Divider + Logout */}
      {logoutItem && (
        <div className="border-t border-gray-200 pt-4">
          <button
            onClick={logoutItem.onClick}
            className="flex items-center w-full text-left p-2 rounded-lg hover:bg-gray-50 transition-colors duration-150"
          >
            <logoutItem.icon className={`w-5 h-5 mr-3 ${logoutItem.color}`} />
            <span className="text-base text-gray-900">{logoutItem.label}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
