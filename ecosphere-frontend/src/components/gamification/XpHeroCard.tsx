import * as React from "react";
import { Rocket } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PLAYER } from "@/components/gamification/mock-data";

function XpHeroCard() {
  const targetPct = Math.round((PLAYER.xp / PLAYER.xpToNext) * 100);
  const [pct, setPct] = React.useState(0);

  React.useEffect(() => {
    const t = setTimeout(() => setPct(targetPct), 400);
    return () => clearTimeout(t);
  }, [targetPct]);

  return (
    <Card className="overflow-hidden border-gamification/30 bg-gradient-to-br from-gamification/10 via-surface-container to-surface-container p-6">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gamification/15 text-gamification">
              <Rocket className="h-6 w-6" strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-h2 text-on-surface">Level {PLAYER.level}</p>
              <p className="text-label-md text-gamification">{PLAYER.role}</p>
            </div>
          </div>
          <p className="mt-3 max-w-md text-body-md text-on-surface-variant">
            Keep up the momentum — {(PLAYER.xpToNext - PLAYER.xp).toLocaleString()} XP to Level {PLAYER.level + 1}.
          </p>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-1.5 flex items-baseline justify-between font-variant-numeric-tabular text-label-md">
            <span className="text-on-surface">{PLAYER.xp.toLocaleString()} XP</span>
            <span className="text-on-surface-variant">{PLAYER.xpToNext.toLocaleString()} XP</span>
          </div>
          <Progress value={pct} colorClassName="bg-gamification" glow className="h-2.5" />
        </div>
      </div>
    </Card>
  );
}

export { XpHeroCard };
