import { StatCard } from "@/components/shared/stat-card";
import { HeatmapGrid } from "@/components/shared/heatmap-grid";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AuditsSection } from "@/components/governance/AuditsSection";
import { GOVERNANCE_KPIS, RISK_MATRIX } from "@/components/governance/mock-data";

export default function Governance() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {GOVERNANCE_KPIS.map((kpi) => (
          <StatCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <Card>
        <CardHeader className="border-b-0">
          <CardTitle>Enterprise Risk Matrix</CardTitle>
          <CardDescription>Likelihood × Impact — hover a cell for detail</CardDescription>
        </CardHeader>
        <div className="p-4 pt-0">
          <HeatmapGrid rows={RISK_MATRIX.rows} columns={RISK_MATRIX.columns} cells={RISK_MATRIX.cells} />
        </div>
      </Card>

      <AuditsSection />
    </div>
  );
}
