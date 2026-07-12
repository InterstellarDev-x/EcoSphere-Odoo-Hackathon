import * as React from "react";
import { ZoomIn, ZoomOut, Printer } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatCard } from "@/components/shared/stat-card";
import { SimpleLineChart } from "@/components/shared/chart";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { StatusPill, type StatusTone } from "@/components/shared/status-pill";
import { Button } from "@/components/ui/button";
import { PREVIEW_KPIS, PREVIEW_TREND, PREVIEW_ROWS, type PreviewRow, type PreviewRowStatus } from "@/components/reports/mock-data";

const STATUS_TONE: Record<PreviewRowStatus, StatusTone> = {
  "On Track": "success",
  Reviewing: "info",
  Critical: "critical",
};

function ReportPreview() {
  const [page] = React.useState(1);
  const [zoom, setZoom] = React.useState(100);

  const columns: DataTableColumn<PreviewRow>[] = [
    { header: "Metric", accessor: (r) => r.metric },
    { header: "Department", accessor: (r) => r.department },
    { header: "Status", accessor: (r) => <StatusPill label={r.status} tone={STATUS_TONE[r.status]} /> },
    { header: "Value", accessor: (r) => <span className="font-variant-numeric-tabular">{r.value}</span> },
  ];

  return (
    <Card className="relative">
      <CardHeader className="flex-row items-center justify-between border-b-0">
        <div>
          <CardTitle>Report Preview</CardTitle>
          <CardDescription>FY26 Q3 · CSRD Disclosure Draft</CardDescription>
        </div>
        <Button size="sm" variant="secondary">
          <Printer className="h-4 w-4" />
          Print
        </Button>
      </CardHeader>

      <div
        className="origin-top space-y-6 p-4 pt-0 transition-transform"
        style={{ transform: `scale(${zoom / 100})` }}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {PREVIEW_KPIS.map((k) => (
            <StatCard key={k.label} {...k} />
          ))}
        </div>

        <div className="rounded-xl border border-outline-variant p-4">
          <p className="mb-2 text-label-md font-medium text-on-surface">Overall ESG Score Trend</p>
          <SimpleLineChart
            data={PREVIEW_TREND}
            xKey="quarter"
            lines={[{ key: "score", color: "var(--color-primary)", name: "ESG Score" }]}
            height={200}
          />
        </div>

        <DataTable columns={columns} data={PREVIEW_ROWS} keyExtractor={(r) => r.id} />
      </div>

      <div className="mx-auto mb-4 mt-4 flex w-fit items-center gap-3 rounded-full border border-outline-variant bg-surface-container-highest px-4 py-2 text-label-sm text-on-surface-variant shadow-lg">
        <button onClick={() => setZoom((z) => Math.max(50, z - 10))} className="hover:text-on-surface">
          <ZoomOut className="h-4 w-4" />
        </button>
        <span className="font-variant-numeric-tabular">{zoom}%</span>
        <button onClick={() => setZoom((z) => Math.min(150, z + 10))} className="hover:text-on-surface">
          <ZoomIn className="h-4 w-4" />
        </button>
        <span className="h-4 w-px bg-outline-variant" />
        <span>Page {page} of 4</span>
      </div>
    </Card>
  );
}

export { ReportPreview };
