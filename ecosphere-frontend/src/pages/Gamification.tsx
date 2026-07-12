import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Timeline } from "@/components/shared/timeline";
import { Leaderboard } from "@/components/shared/leaderboard";
import { BadgeGallery } from "@/components/shared/badge-gallery";
import { XpHeroCard } from "@/components/gamification/XpHeroCard";
import { ChallengesGrid } from "@/components/gamification/ChallengesGrid";
import { RewardsSection } from "@/components/gamification/RewardsSection";
import { ACHIEVEMENT_TIMELINE, LEADERBOARD, BADGES } from "@/components/gamification/mock-data";

export default function Gamification() {
  return (
    <div className="space-y-6">
      <XpHeroCard />

      <ChallengesGrid />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader className="border-b-0">
            <CardTitle>Achievement Timeline</CardTitle>
          </CardHeader>
          <div className="p-4 pt-0">
            <Timeline events={ACHIEVEMENT_TIMELINE} />
          </div>
        </Card>

        <Card>
          <CardHeader className="border-b-0">
            <CardTitle>Leaderboard</CardTitle>
          </CardHeader>
          <div className="p-4 pt-0">
            <Leaderboard entries={LEADERBOARD} />
          </div>
        </Card>

        <RewardsSection />
      </div>

      <Card>
        <CardHeader className="border-b-0">
          <CardTitle>Badge Collection</CardTitle>
        </CardHeader>
        <div className="p-4 pt-0">
          <BadgeGallery badges={BADGES} />
        </div>
      </Card>
    </div>
  );
}
