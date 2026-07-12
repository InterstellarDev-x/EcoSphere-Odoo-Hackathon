import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  role: string;
  points: number;
  avatarUrl?: string;
  isCurrentUser?: boolean;
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function Leaderboard({ entries, className }: { entries: LeaderboardEntry[]; className?: string }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {entries.map((entry) => (
        <div
          key={entry.id}
          className={cn(
            "flex items-center gap-4 rounded-lg px-3 py-2.5 transition-colors",
            entry.isCurrentUser
              ? "border border-primary/40 bg-primary/5"
              : "hover:bg-surface-container-high",
          )}
        >
          <span
            className={cn(
              "w-6 text-center font-mono text-label-md",
              entry.rank <= 3 ? "text-gamification" : "text-on-surface-variant",
            )}
          >
            {entry.rank}
          </span>
          <Avatar>
            <AvatarImage src={entry.avatarUrl} alt={entry.name} />
            <AvatarFallback>{initials(entry.name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-label-md font-medium text-on-surface">{entry.name}</p>
            <p className="truncate text-label-sm text-on-surface-variant">{entry.role}</p>
          </div>
          <span className="font-variant-numeric-tabular text-label-md font-semibold text-on-surface">
            {entry.points.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

export { Leaderboard };
export type { LeaderboardEntry };
