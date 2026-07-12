import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageCard } from "@/components/shared/image-card";
import { CHALLENGES } from "@/components/gamification/mock-data";

function ChallengesGrid() {
  return (
    <Card>
      <CardHeader className="border-b-0">
        <CardTitle>Active Challenges</CardTitle>
      </CardHeader>
      <div className="grid grid-cols-1 gap-4 p-4 pt-0 sm:grid-cols-2 xl:grid-cols-3">
        {CHALLENGES.map((c) => (
          <ImageCard key={c.id} {...c} />
        ))}
      </div>
    </Card>
  );
}

export { ChallengesGrid };
