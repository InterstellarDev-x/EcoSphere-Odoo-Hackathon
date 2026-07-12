import * as React from "react";
import { ListChecks } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { StatusPill, type StatusTone } from "@/components/shared/status-pill";
import { AUDITS, type Audit, type AuditStatus } from "@/components/governance/mock-data";

const STATUS_TONE: Record<AuditStatus, StatusTone> = {
  "In Progress": "info",
  Scheduled: "neutral",
  Complete: "success",
  Overdue: "critical",
};

const FILTERS = ["All Audits", "Active", "Archived"] as const;

function AuditsSection() {
  const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("All Audits");

  const filtered = AUDITS.filter((a) => {
    if (filter === "Active") return a.status === "In Progress" || a.status === "Scheduled" || a.status === "Overdue";
    if (filter === "Archived") return a.status === "Complete";
    return true;
  });

  const columns: DataTableColumn<Audit>[] = [
    {
      header: "Audit",
      accessor: (a) => (
        <div>
          <p className="font-medium text-on-surface">{a.title}</p>
          <p className="font-mono text-[11px] text-on-surface-variant">{a.auditId}</p>
        </div>
      ),
    },
    { header: "Status", accessor: (a) => <StatusPill label={a.status} tone={STATUS_TONE[a.status]} /> },
    { header: "Date", accessor: (a) => <span className="font-mono text-[13px]">{a.date}</span> },
    {
      header: "Progress",
      accessor: (a) => (
        <div className="flex items-center gap-2">
          <Progress value={a.progress} colorClassName="bg-tertiary" className="w-24" />
          <span className="font-variant-numeric-tabular text-label-sm text-on-surface-variant">{a.progress}%</span>
        </div>
      ),
    },
  ];

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between border-b-0">
        <CardTitle>Audit Management</CardTitle>
        <Button size="sm" variant="secondary">
          <ListChecks className="h-4 w-4" />
          New Audit
        </Button>
      </CardHeader>
      <div className="px-4 pb-2">
        <Tabs value={filter} onValueChange={(v) => setFilter(v as (typeof FILTERS)[number])}>
          <TabsList>
            {FILTERS.map((f) => (
              <TabsTrigger key={f} value={f}>
                {f}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
      <DataTable columns={columns} data={filtered} keyExtractor={(a) => a.id} />
    </Card>
  );
}

export { AuditsSection };
