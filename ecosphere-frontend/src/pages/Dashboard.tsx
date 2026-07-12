import { StatCard } from "@/components/shared/stat-card";
import { ChartCard } from "@/components/shared/chart-card";
import { SimpleLineChart } from "@/components/shared/chart";
import { Timeline } from "@/components/shared/timeline";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { DepartmentPerformance } from "@/components/dashboard/DepartmentPerformance";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { UpcomingDeadlines } from "@/components/dashboard/UpcomingDeadlines";
import { DASHBOARD_KPIS, CARBON_TREND, ACTIVITY_FEED } from "@/components/dashboard/mock-data";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {DASHBOARD_KPIS.map((kpi) => (
          <StatCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ChartCard
          title="Carbon Emissions Trend"
          description="Actual vs. target, last 6 months (t CO₂e)"
          className="lg:col-span-2"
        >
          <SimpleLineChart
            data={CARBON_TREND}
            xKey="month"
            showLegend
            lines={[
              { key: "emissions", color: "var(--color-primary)", name: "Actual" },
              { key: "target", color: "var(--color-on-surface-variant)", name: "Target" },
            ]}
          />
        </ChartCard>

        <DepartmentPerformance />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <QuickActions />

        <Card className="lg:col-span-1">
          <CardHeader className="border-b-0">
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <div className="p-4 pt-0">
            <Timeline events={ACTIVITY_FEED} />
          </div>
        </Card>

        <UpcomingDeadlines />
      </div>
    </div>
  );
}
