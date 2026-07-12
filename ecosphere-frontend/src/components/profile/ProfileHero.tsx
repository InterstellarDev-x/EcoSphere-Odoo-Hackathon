import * as React from "react";
import { BadgeCheck, MapPin, CalendarDays } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PROFILE } from "@/components/profile/mock-data";

function ProfileHero() {
  const targetPct = Math.round((PROFILE.xp / PROFILE.xpToNext) * 100);
  const [pct, setPct] = React.useState(0);

  React.useEffect(() => {
    const t = setTimeout(() => setPct(targetPct), 400);
    return () => clearTimeout(t);
  }, [targetPct]);

  return (
    <div className="rounded-xl border border-outline-variant bg-surface-container p-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="relative shrink-0">
            <Avatar className="h-28 w-28 rounded-2xl border-2 border-outline-variant">
              <AvatarImage src={PROFILE.avatarUrl} alt={PROFILE.name} />
              <AvatarFallback className="rounded-2xl text-h2">AS</AvatarFallback>
            </Avatar>
            <span className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-surface-container bg-primary text-on-primary">
              <BadgeCheck className="h-4.5 w-4.5" strokeWidth={2} />
            </span>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-h1 text-on-surface">{PROFILE.name}</h1>
              <Badge variant="gamification">Level {PROFILE.level}</Badge>
            </div>
            <p className="mt-1 text-label-md text-on-surface-variant">{PROFILE.role}</p>
            <p className="mt-3 max-w-md text-body-md text-on-surface-variant">{PROFILE.bio}</p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-label-sm text-on-surface-variant">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                {PROFILE.location}
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.5} />
                {PROFILE.joined}
              </span>
            </div>
          </div>
        </div>

        <div className="w-full max-w-xs md:w-64">
          <div className="mb-1.5 flex items-baseline justify-between font-variant-numeric-tabular text-label-md">
            <span className="text-on-surface">{PROFILE.xp.toLocaleString()} XP</span>
            <span className="text-on-surface-variant">{PROFILE.xpToNext.toLocaleString()} XP</span>
          </div>
          <Progress value={pct} colorClassName="bg-gamification" glow className="h-2.5" />
        </div>
      </div>
    </div>
  );
}

export { ProfileHero };
