import { Link } from "@tanstack/react-router";
import { Leaf, FileBarChart, HelpCircle, LogOut } from "lucide-react";
import { NAV_ITEMS } from "@/components/layout/nav-config";
import { cn } from "@/lib/utils";

function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-70 flex-col border-r border-outline-variant bg-surface-container-low md:flex">
      <div className="flex h-16 items-center gap-2.5 border-b border-outline-variant px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
          <Leaf className="h-5 w-5" strokeWidth={2} />
        </div>
        <div>
          <p className="text-label-md font-semibold text-on-surface">EcoSphere</p>
          <p className="text-label-sm text-on-surface-variant">Enterprise ESG</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              to={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-label-md text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
              activeProps={{
                className: "!bg-primary/10 !text-primary",
              }}
            >
              <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-outline-variant p-3">
        <button
          type="button"
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-label-md font-medium text-on-primary transition-transform active:scale-[0.98]",
          )}
        >
          <FileBarChart className="h-4 w-4" strokeWidth={1.5} />
          Generate Report
        </button>

        <div className="space-y-1">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-label-md text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
          >
            <HelpCircle className="h-4.5 w-4.5" strokeWidth={1.5} />
            Help Center
          </button>
          <Link
            to="/"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-label-md text-on-surface-variant transition-colors hover:bg-error/10 hover:text-error"
          >
            <LogOut className="h-4.5 w-4.5" strokeWidth={1.5} />
            Sign Out
          </Link>
        </div>
      </div>
    </aside>
  );
}

export { Sidebar };
