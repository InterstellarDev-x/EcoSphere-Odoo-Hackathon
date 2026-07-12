import {
  LayoutDashboard,
  Sprout,
  Users,
  Gavel,
  Puzzle,
  BarChart3,
  Settings as SettingsIcon,
  type LucideIcon,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Environmental", href: "/environmental", icon: Sprout },
  { label: "Social", href: "/social", icon: Users },
  { label: "Governance", href: "/governance", icon: Gavel },
  { label: "Gamification", href: "/gamification", icon: Puzzle },
  { label: "Reports", href: "/reports", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: SettingsIcon },
];

export type { NavItem };
