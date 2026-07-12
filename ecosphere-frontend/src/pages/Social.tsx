import { StatCard } from "@/components/shared/stat-card";
import { HeatmapGrid } from "@/components/shared/heatmap-grid";
import { ImageCard } from "@/components/shared/image-card";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ApprovalQueue } from "@/components/social/ApprovalQueue";
import { SOCIAL_KPIS, DIVERSITY_HEATMAP, ACTIVITY_CARDS } from "@/components/social/mock-data";

export default function Social() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {SOCIAL_KPIS.map((kpi) => (
          <StatCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <Card>
        <CardHeader className="border-b-0">
          <CardTitle>Diversity & Inclusion Heatmap</CardTitle>
          <CardDescription>Representation by level — hover a cell for detail</CardDescription>
        </CardHeader>
        <div className="p-4 pt-0">
          <HeatmapGrid rows={DIVERSITY_HEATMAP.rows} columns={DIVERSITY_HEATMAP.columns} cells={DIVERSITY_HEATMAP.cells} />
        </div>
      </Card>

      <ApprovalQueue />

      <Card>
        <CardHeader className="border-b-0">
          <CardTitle>Volunteering & Engagement</CardTitle>
        </CardHeader>
        <div className="grid grid-cols-1 gap-4 p-4 pt-0 sm:grid-cols-2">
          {ACTIVITY_CARDS.map((a) => (
            <ImageCard key={a.id} {...a} />
          ))}
        </div>
      </Card>
    </div>
  );
}
