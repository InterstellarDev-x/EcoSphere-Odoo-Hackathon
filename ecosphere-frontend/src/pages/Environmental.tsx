import { StatCard } from "@/components/shared/stat-card";
import { ChartCard } from "@/components/shared/chart-card";
import { SimpleBarChart } from "@/components/shared/chart";
import { CarbonCalculator } from "@/components/environmental/CarbonCalculator";
import { GoalsSection } from "@/components/environmental/GoalsSection";
import { ENVIRONMENTAL_KPIS, SCOPE_EMISSIONS } from "@/components/environmental/mock-data";

export default function Environmental() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {ENVIRONMENTAL_KPIS.map((kpi) => (
          <StatCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ChartCard
          title="Emissions by Scope"
          description="Scope 1, 2 & 3 — last 6 months (t CO₂e)"
          className="lg:col-span-2"
        >
          <SimpleBarChart
            data={SCOPE_EMISSIONS}
            xKey="month"
            showLegend
            bars={[
              { key: "scope1", color: "var(--color-primary)", name: "Scope 1" },
              { key: "scope2", color: "var(--color-secondary)", name: "Scope 2" },
              { key: "scope3", color: "var(--color-tertiary)", name: "Scope 3" },
            ]}
          />
        </ChartCard>

        <CarbonCalculator />
      </div>

      <GoalsSection />
    </div>
  );
}
