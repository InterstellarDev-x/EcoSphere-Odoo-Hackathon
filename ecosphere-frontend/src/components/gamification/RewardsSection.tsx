import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { REWARDS } from "@/components/gamification/mock-data";

function RewardsSection() {
  return (
    <Card>
      <CardHeader className="border-b-0">
        <CardTitle>Redeem Rewards</CardTitle>
      </CardHeader>
      <div className="space-y-3 p-4 pt-0">
        {REWARDS.map((r) => {
          const Icon = r.icon;
          return (
            <div
              key={r.title}
              className="flex items-center gap-3 rounded-lg border border-outline-variant bg-surface-container-low p-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gamification/10 text-gamification">
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-label-md font-medium text-on-surface">{r.title}</p>
                <p className="truncate text-label-sm text-on-surface-variant">{r.description}</p>
              </div>
              <Button size="sm" variant="secondary">
                Redeem
              </Button>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export { RewardsSection };
