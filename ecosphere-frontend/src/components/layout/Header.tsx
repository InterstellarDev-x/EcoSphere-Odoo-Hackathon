import { Link } from "@tanstack/react-router";
import { Search, Bell, Settings as SettingsIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Kbd } from "@/components/ui/kbd";
import { RECENT_NOTIFICATIONS } from "@/components/layout/mock-notifications";
import { cn } from "@/lib/utils";

interface HeaderProps {
  title: string;
  onOpenPalette: () => void;
}

function Header({ title, onOpenPalette }: HeaderProps) {
  const unread = RECENT_NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-outline-variant bg-surface-container-lowest/80 px-6 backdrop-blur-xl">
      <h1 className="text-h3 text-on-surface">{title}</h1>

      <button
        type="button"
        onClick={onOpenPalette}
        className="ml-4 flex h-10 flex-1 max-w-sm items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 text-label-md text-on-surface-variant transition-colors hover:border-outline"
      >
        <Search className="h-4 w-4" strokeWidth={1.5} />
        Search ESG data, reports, or people...
        <Kbd className="ml-auto">⌘K</Kbd>
      </button>

      <div className="ml-auto flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
            >
              <Bell className="h-4.5 w-4.5" strokeWidth={1.5} />
              {unread > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-error" />
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {RECENT_NOTIFICATIONS.map((n) => (
              <DropdownMenuItem key={n.id} className="flex-col items-start gap-0.5">
                <span className={cn("text-label-md", !n.read && "font-semibold text-on-surface")}>
                  {n.title}
                </span>
                <span className="text-label-sm text-on-surface-variant">{n.description}</span>
                <span className="font-mono text-[11px] text-on-surface-variant">{n.timestamp}</span>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/notifications" className="justify-center text-primary">
                View all notifications
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Link
          to="/settings"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
        >
          <SettingsIcon className="h-4.5 w-4.5" strokeWidth={1.5} />
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button type="button" className="rounded-full">
              <Avatar>
                <AvatarImage src="https://i.pravatar.cc/80?img=12" alt="Alex Sterling" />
                <AvatarFallback>AS</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Alex Sterling</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/profile">Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/settings">Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/">Sign out</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export { Header };
