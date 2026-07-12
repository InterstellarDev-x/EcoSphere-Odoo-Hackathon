import { Link } from "@tanstack/react-router";
import { LayoutDashboard, BarChart3, Bell, Settings as SettingsIcon, Plus } from "lucide-react";

const ITEMS = [
  { label: "Home", href: "/dashboard", icon: LayoutDashboard },
  { label: "Reports", href: "/reports", icon: BarChart3 },
] as const;

function MobileBottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t border-outline-variant bg-surface-container-lowest/95 backdrop-blur-xl md:hidden">
      {ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            to={item.href}
            className="flex flex-col items-center gap-1 text-on-surface-variant"
            activeProps={{ className: "!text-primary" }}
          >
            <Icon className="h-5 w-5" strokeWidth={1.5} />
            <span className="text-[11px]">{item.label}</span>
          </Link>
        );
      })}

      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-on-primary shadow-lg"
      >
        <Plus className="h-5 w-5" strokeWidth={2} />
      </button>

      <Link
        to="/notifications"
        className="flex flex-col items-center gap-1 text-on-surface-variant"
        activeProps={{ className: "!text-primary" }}
      >
        <Bell className="h-5 w-5" strokeWidth={1.5} />
        <span className="text-[11px]">Alerts</span>
      </Link>
      <Link
        to="/settings"
        className="flex flex-col items-center gap-1 text-on-surface-variant"
        activeProps={{ className: "!text-primary" }}
      >
        <SettingsIcon className="h-5 w-5" strokeWidth={1.5} />
        <span className="text-[11px]">Settings</span>
      </Link>
    </nav>
  );
}

export { MobileBottomNav };
