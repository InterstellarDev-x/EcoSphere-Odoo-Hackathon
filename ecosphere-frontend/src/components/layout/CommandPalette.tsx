import * as React from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search, FileText, History, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { NAV_ITEMS } from "@/components/layout/nav-config";

const RECENT_SEARCHES = ["Scope 3 emissions report", "Board diversity metrics", "SSO configuration"];

const TOP_REPORTS = [
  { title: "FY24 Sustainability Report", meta: "Updated 2 days ago" },
  { title: "Governance Risk Assessment", meta: "Updated 1 week ago" },
];

function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate();

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showClose={false} className="top-[20%] max-w-xl translate-y-0 p-0">
        <div className="flex items-center gap-3 border-b border-outline-variant px-4 py-3.5">
          <Search className="h-5 w-5 text-on-surface-variant" strokeWidth={1.5} />
          <input
            autoFocus
            placeholder="Search ESG data, reports, or people..."
            className="flex-1 bg-transparent text-body-lg text-on-surface outline-none placeholder:text-on-surface-variant/70"
          />
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="flex items-center gap-1 rounded-md border border-outline-variant px-2 py-1 text-label-sm text-on-surface-variant"
          >
            <X className="h-3 w-3" /> ESC
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          <p className="px-2.5 py-2 text-label-sm uppercase tracking-wide text-on-surface-variant">
            Quick navigation
          </p>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.href}
                onClick={() => {
                  onOpenChange(false);
                  navigate({ to: item.href });
                }}
                className="flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left text-label-md text-on-surface transition-colors hover:bg-surface-container-high"
              >
                <Icon className="h-4 w-4 text-on-surface-variant" strokeWidth={1.5} />
                {item.label}
              </button>
            );
          })}

          <p className="mt-2 px-2.5 py-2 text-label-sm uppercase tracking-wide text-on-surface-variant">
            Top reports
          </p>
          {TOP_REPORTS.map((r) => (
            <button
              key={r.title}
              onClick={() => {
                onOpenChange(false);
                navigate({ to: "/reports" });
              }}
              className="flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-surface-container-high"
            >
              <FileText className="h-4 w-4 text-on-surface-variant" strokeWidth={1.5} />
              <span className="flex-1">
                <span className="block text-label-md text-on-surface">{r.title}</span>
                <span className="block text-label-sm text-on-surface-variant">{r.meta}</span>
              </span>
            </button>
          ))}

          <p className="mt-2 px-2.5 py-2 text-label-sm uppercase tracking-wide text-on-surface-variant">
            Recent searches
          </p>
          {RECENT_SEARCHES.map((s) => (
            <button
              key={s}
              className="flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left text-label-md text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
            >
              <History className="h-4 w-4" strokeWidth={1.5} />
              {s}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-outline-variant px-4 py-2.5 text-label-sm text-on-surface-variant">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            System Online
          </span>
          <span className="flex items-center gap-2">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            to navigate
            <Kbd>↵</Kbd>
            to select
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { CommandPalette };
