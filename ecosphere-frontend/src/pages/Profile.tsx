import * as React from "react";
import { ChartCard } from "@/components/shared/chart-card";
import { SimpleBarChart } from "@/components/shared/chart";
import { Timeline } from "@/components/shared/timeline";
import { BadgeGallery } from "@/components/shared/badge-gallery";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfileHero } from "@/components/profile/ProfileHero";
import { AchievementCards } from "@/components/profile/AchievementCards";
import { PROFILE_TIMELINE, PROFILE_BADGES, PARTICIPATION_6MO, PARTICIPATION_1YR } from "@/components/profile/mock-data";

export default function Profile() {
  const [range, setRange] = React.useState<"6mo" | "1yr">("6mo");
  const data = range === "6mo" ? PARTICIPATION_6MO : PARTICIPATION_1YR;

  return (
    <div className="space-y-6">
      <ProfileHero />

      <AchievementCards />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ChartCard
          title="Participation History"
          description="Sustainability activities logged over time"
          actions={
            <Tabs value={range} onValueChange={(v) => setRange(v as typeof range)}>
              <TabsList>
                <TabsTrigger value="6mo">6 Months</TabsTrigger>
                <TabsTrigger value="1yr">1 Year</TabsTrigger>
              </TabsList>
            </Tabs>
          }
          className="lg:col-span-2"
        >
          <SimpleBarChart
            data={data}
            xKey="period"
            bars={[{ key: "activities", color: "var(--color-primary)", name: "Activities" }]}
          />
        </ChartCard>

        <Card>
          <CardHeader className="border-b-0">
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <div className="p-4 pt-0">
            <Timeline events={PROFILE_TIMELINE} />
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader className="border-b-0">
          <CardTitle>Badges</CardTitle>
        </CardHeader>
        <div className="p-4 pt-0">
          <BadgeGallery badges={PROFILE_BADGES} />
        </div>
      </Card>
    </div>
  );
}
