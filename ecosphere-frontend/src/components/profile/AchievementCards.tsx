import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ACHIEVEMENTS } from "@/components/profile/mock-data";

const BORDER_BY_MODULE = {
  primary: "border-l-primary",
  secondary: "border-l-secondary",
  tertiary: "border-l-tertiary",
  gamification: "border-l-gamification",
};

const ICON_BY_MODULE = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/10 text-secondary",
  tertiary: "bg-tertiary/10 text-tertiary",
  gamification: "bg-gamification/10 text-gamification",
};

function AchievementCards() {
  return (
    <Card>
      <CardHeader className="border-b-0">
        <CardTitle>Achievements</CardTitle>
      </CardHeader>
      <div className="grid grid-cols-1 gap-4 p-4 pt-0 md:grid-cols-3">
        {ACHIEVEMENTS.map((a) => {
          const Icon = a.icon;
          return (
            <div
              key={a.id}
              className={cn("rounded-lg border border-outline-variant border-l-2 bg-surface-container-low p-4", BORDER_BY_MODULE[a.module])}
            >
              <div className="flex items-start justify-between">
                <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg", ICON_BY_MODULE[a.module])}>
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
                </span>
                <Badge variant="gamification">+{a.xp} XP</Badge>
              </div>
              <p className="mt-3 text-label-md font-medium text-on-surface">{a.title}</p>
              <p className="mt-1 text-label-sm text-on-surface-variant">{a.description}</p>
              <p className="mt-3 text-label-sm text-on-surface-variant">{a.date}</p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export { AchievementCards };
