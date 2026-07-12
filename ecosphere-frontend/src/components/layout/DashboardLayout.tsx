import * as React from "react";
import { Outlet, useRouterState } from "@tanstack/react-router";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { NAV_ITEMS } from "@/components/layout/nav-config";

const TITLE_OVERRIDES: Record<string, string> = {
  "/notifications": "Notification Center",
};

// Profile uses its own hero header instead of the standard topbar.
const HEADERLESS_ROUTES = new Set(["/profile"]);

function DashboardLayout() {
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const title =
    TITLE_OVERRIDES[pathname] ?? NAV_ITEMS.find((item) => item.href === pathname)?.label ?? "EcoSphere";

  const showHeader = !HEADERLESS_ROUTES.has(pathname);

  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      <div className="flex min-h-screen flex-col md:pl-70">
        {showHeader && <Header title={title} onOpenPalette={() => setPaletteOpen(true)} />}
        <main className="flex-1 px-4 py-6 pb-24 md:px-6 md:pb-6">
          <Outlet />
        </main>
        <Footer />
      </div>
      <MobileBottomNav />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </div>
  );
}

export { DashboardLayout };
