import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface GalleryBadge {
  id: string;
  icon: LucideIcon;
  name: string;
  locked?: boolean;
}

function BadgeGallery({ badges, className }: { badges: GalleryBadge[]; className?: string }) {
  return (
    <TooltipProvider delayDuration={150}>
      <div className={cn("grid grid-cols-4 gap-4 sm:grid-cols-5 md:grid-cols-6", className)}>
        {badges.map((badge) => {
          const Icon = badge.icon;
          return (
            <Tooltip key={badge.id}>
              <TooltipTrigger asChild>
                <div
                  className={cn(
                    "flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-outline-variant transition-transform hover:scale-105",
                    badge.locked
                      ? "bg-surface-container-high text-on-surface-variant/40 grayscale"
                      : "bg-gamification/10 text-gamification",
                  )}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
              </TooltipTrigger>
              <TooltipContent>{badge.locked ? `${badge.name} (locked)` : badge.name}</TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}

export { BadgeGallery };
export type { GalleryBadge };
