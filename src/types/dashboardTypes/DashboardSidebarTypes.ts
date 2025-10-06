// import { LucideIcon } from "lucide-react";
// import { ElementType } from "react";
// import { IconType } from "react-icons";

// // Base item interface
// export interface BaseSidebarItem {
//   id: string;
//   label: string;
//   badge?: number | string;
//   disabled?: boolean;
//   onClick?: () => void;
// }

// // Extended item interfaces for different icon types
// export interface DashboardSidebarItem extends BaseSidebarItem {
//   icon?: ElementType;
//   active?: boolean;
// }

// export interface SidebarItem extends BaseSidebarItem {
//   icon?: LucideIcon | IconType;
// }

// // Section interfaces
// export interface DashboardSidebarSection {
//   id?: string;
//   title?: string;
//   items: DashboardSidebarItem[];
//   collapsible?: boolean;
//   defaultCollapsed?: boolean;
// }

// export interface SidebarSection {
//   id?: string;
//   title?: string;
//   items: SidebarItem[];
//   collapsible?: boolean;
//   defaultCollapsed?: boolean;
// }

// // Component props interfaces
// export interface LegacyDashboardSidebarProps {
//   activeSection: string;
//   setActiveSection: (section: string) => void;
// }

// export interface DashboardSidebarProps {
//   sections: SidebarSection[];
//   activeItemId: string;
//   onItemClick: (itemId: string, item: SidebarItem) => void;
//   className?: string;
//   header?: React.ReactNode;
//   footer?: React.ReactNode;
//   variant?: "default" | "compact" | "floating";
//   showActiveIndicator?: boolean;
// }

// // Union type for all possible sidebar items
// export type AnySidebarItem = DashboardSidebarItem | SidebarItem;

// // Utility types for component variations
// export type SidebarVariant = "default" | "compact" | "floating";

// // Configuration type for predefined sidebar layouts
// export interface SidebarConfig {
//   variant: SidebarVariant;
//   showSectionTitles: boolean;
//   showActiveIndicator: boolean;
//   itemSize: "small" | "medium" | "large";
// }

import { LucideIcon } from "lucide-react";
import { ElementType } from "react";
import { IconType } from "react-icons";

export interface SidebarItem {
  id: string;
  label: string;
  icon?: LucideIcon | IconType | ElementType;
  badge?: number | string;
  disabled?: boolean;
  onClick?: () => void;
  href?: string;
}

export interface SidebarSection {
  id?: string;
  title?: string;
  items: SidebarItem[];
  collapsible?: boolean;
  defaultCollapsed?: boolean;
}

export interface DashboardSidebarProps {
  // Content
  sections: SidebarSection[];
  activeItemId: string;
  hideOnDesktop?: boolean;
  onItemClick: (itemId: string, item: SidebarItem) => void;
  
  // User profile
  user?: {
    name: string;
    role: string;
    avatar: string;
  };
  showProfile?: boolean;
  
  // Layout control
  className?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  variant?: "default" | "compact" | "floating";
  showActiveIndicator?: boolean;
  
  // Responsive control
  isDesktopSidebarOpen?: boolean;
  onDesktopSidebarToggle?: (isOpen: boolean) => void;
  defaultDesktopOpen?: boolean;
  
  // Mobile specific
  mobileBreakpoint?: number;
}

export interface MobileSidebarControls {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
}