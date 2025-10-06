/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { MdClose } from "react-icons/md";
// import { CiGrid41 } from "react-icons/ci";
import {
  DashboardSidebarProps,
  MobileSidebarControls,
  SidebarItem,
  SidebarSection,
} from "@/types/dashboardTypes/DashboardSidebarTypes";
import { BsGrid } from "react-icons/bs";

const Sidebar: React.FC<DashboardSidebarProps> = ({
  sections,
  activeItemId,
  onItemClick,
  user,
  showProfile = true,
  className = "",
  header,
  variant = "default",
  showActiveIndicator = true,
  hideOnDesktop = false,
  mobileBreakpoint = 768,
}) => {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Detect mobile/desktop with proper initialization
  useEffect(() => {
    const checkMobile = () => {
      return window.innerWidth < mobileBreakpoint;
    };

    const handleResize = () => {
      const mobile = checkMobile();
      setIsMobile(mobile);
      if (!mobile) {
        setIsMobileOpen(false);
      }
    };

    // Set initial state
    setIsMobile(checkMobile());

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [mobileBreakpoint]);

  const mobileControls: MobileSidebarControls = {
    isOpen: isMobileOpen,
    onOpen: () => setIsMobileOpen(true),
    onClose: () => setIsMobileOpen(false),
    onToggle: () => setIsMobileOpen((prev) => !prev),
  };

  useEffect(() => {
    if (!isMobile) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileOpen) mobileControls.onClose();
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        isMobileOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target as Node)
      ) {
        mobileControls.onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileOpen, isMobile]);

  // Style presets
  const styleConfig = {
    default: {
      container: "bg-white rounded-2xl border border-dashed border-strok",
      item: "px-4 py-3",
      iconSize: 18,
      width: "w-64",
    },
    compact: {
      container: "bg-white rounded-lg border border-dashed border-stroke",
      item: "px-3 py-2",
      iconSize: 16,
      width: "w-48",
    },
    floating: {
      container: "bg-white rounded-2xl shadow-lg border border-gray-200",
      item: "px-4 py-3",
      iconSize: 18,
      width: "w-64",
    },
  };

  const config = styleConfig[variant];

  const getItemStyles = (item: SidebarItem) => {
    if (item.disabled) {
      return `flex items-center w-full text-sm rounded-md ${config.item} text-gray-400 cursor-not-allowed opacity-60`;
    }
    const isActive = activeItemId === item.id;
    const activeStyles = showActiveIndicator
      ? "bg-green-50 text-green-700 font-medium border-l-2 border-l-green-500"
      : "bg-gray-100 text-gray-900 font-medium";
    return `flex items-center w-full text-sm rounded-md transition-all duration-200 ${
      config.item
    } ${
      isActive
        ? activeStyles
        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
    }`;
  };

  const renderIcon = (
    IconComponent: React.ElementType | undefined,
    size?: number
  ) =>
    IconComponent ? (
      <IconComponent size={size || config.iconSize} className="flex-shrink-0" />
    ) : null;

  const renderBadge = (badge?: number | string) =>
    badge || badge === 0 ? (
      <span className="ml-auto bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium min-w-[20px] text-center">
        {badge}
      </span>
    ) : null;

  const renderItems = (items: SidebarItem[]) =>
    items.map((item) =>
      item.href ? (
        <Link
          key={item.id}
          href={item.href}
          onClick={() => {
            onItemClick(item.id, item);
            if (isMobile) {
              mobileControls.onClose();
            }
          }}
          className={getItemStyles(item)}
        >
          {item.icon && <span className="mr-3">{renderIcon(item.icon)}</span>}
          <span className="flex flex-col truncate">{item.label}</span>
          {renderBadge(item.badge)}
        </Link>
      ) : (
        <button
          key={item.id}
          onClick={() => {
            if (!item.disabled) {
              onItemClick(item.id, item);
              if (isMobile) {
                mobileControls.onClose();
              }
            }
          }}
          disabled={item.disabled}
          className={getItemStyles(item)}
        >
          {item.icon && <span className="mr-3">{renderIcon(item.icon)}</span>}
          <span className="flex flex-col truncate">{item.label}</span>
          {renderBadge(item.badge)}
        </button>
      )
    );

  const renderSections = (sections: SidebarSection[]) =>
    sections.map((section, index) => (
      <div key={section.id || `section-${index}`}>
        {section.title && (
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">
            {section.title}
          </div>
        )}
        <div className="space-y-1">{renderItems(section.items)}</div>
      </div>
    ));

  const DesktopSidebar = (
    <aside
      className={`${config.width} ${config.container} ${className} flex flex-col h-full sticky top-0`}
    >
      {showProfile && user && (
        <div className="p-4 border-b border-gray-100 flex flex-col items-center gap-3 bg-gradient-to-b from-[#F4F6F0] to-white">
          <Image
            src={user.avatar}
            alt={user.name}
            width={40}
            height={40}
            className="rounded-full"
          />
          <div className="flex flex-col min-w-0">
            <p className="font-medium text-gray-900 truncate">{user.name}</p>
          </div>
        </div>
      )}
      <nav className="flex flex-col p-4 space-y-4 overflow-y-auto">
        {renderSections(sections)}
      </nav>
    </aside>
  );

  const MobileSidebar = (
    <>
      <button
        onClick={mobileControls.onToggle}
        aria-label={isMobileOpen ? "Close sidebar" : "Open sidebar"}
        aria-expanded={isMobileOpen}
        className="md:hidden fixed top-3 right-4 z-50  p-2 text-white font-extrabold transition transform-gpu"
      >
        {isMobileOpen ? (
          <MdClose
            size={25}
            className={`absolute top-1 right-1 transition-all duration-300 transform ${
              isMobileOpen
                ? "opacity-100 scale-100 rotate-0"
                : "opacity-0 scale-75 -rotate-45"
            }`}
          />
        ) : (
          <BsGrid
            size={25}
            className={`absolute top-1 right-1 transition-all duration-300 transform ${
              isMobileOpen
                ? "opacity-0 scale-75 rotate-45"
                : "opacity-100 scale-100 rotate-0"
            }`}
          />
        )}
      </button>

      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 md:hidden"
          onClick={mobileControls.onClose}
        />
      )}

      <aside
        ref={sidebarRef}
        className={`fixed top-14 right-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-40 md:hidden ${
          isMobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="navigation"
        aria-hidden={!isMobileOpen}
      >
        <div className="h-full flex flex-col">
          <div className="px-4 py-2 border-b border-gray-100">
            {header || (
              <h1 className="text-xl font-semibold text-gray-900">Menu</h1>
            )}
          </div>
          {showProfile && user && (
            <div className="p-4 border-b border-gray-100 flex items-center gap-3">
              <Image
                src={user.avatar}
                alt={user.name}
                width={48}
                height={48}
                className="rounded-full"
              />
              <div>
                <p className="font-medium text-gray-900">{user.name}</p>
                <p className="text-sm text-gray-500">{user.role}</p>
              </div>
            </div>
          )}
          <nav className="flex flex-col p-4 space-y-6 overflow-y-auto">
            {renderSections(sections)}
          </nav>
        </div>
      </aside>
    </>
  );

  if (isMobile === null) {
    return null;
  }

  if (isMobile) {
    return MobileSidebar;
  } else {
    return hideOnDesktop ? DesktopSidebar : null;
  }
};

export default Sidebar;
