import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface TimelineEvent {
  id: string;
  icon: LucideIcon;
  title: string;
  description?: string;
  timestamp: string;
  accent?: "primary" | "secondary" | "tertiary" | "gamification" | "neutral";
}

const accentDot: Record<NonNullable<TimelineEvent["accent"]>, string> = {
  primary: "bg-primary/15 text-primary ring-primary/30",
  secondary: "bg-secondary/15 text-secondary ring-secondary/30",
  tertiary: "bg-tertiary/15 text-tertiary ring-tertiary/30",
  gamification: "bg-gamification/15 text-gamification ring-gamification/30",
  neutral: "bg-surface-container-high text-on-surface-variant ring-outline-variant",
};

function Timeline({ events, className }: { events: TimelineEvent[]; className?: string }) {
  return (
    <ol className={cn("relative space-y-6 border-l border-outline-variant pl-6", className)}>
      {events.map((event) => {
        const Icon = event.icon;
        return (
          <li key={event.id} className="relative">
            <span
              className={cn(
                "absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-offset-0",
                accentDot[event.accent ?? "neutral"],
              )}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-label-md font-medium text-on-surface">{event.title}</p>
              <span className="shrink-0 font-mono text-[11px] text-on-surface-variant">{event.timestamp}</span>
            </div>
            {event.description && (
              <p className="mt-0.5 text-body-md text-on-surface-variant">{event.description}</p>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export { Timeline };
export type { TimelineEvent };
