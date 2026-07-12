import * as React from "react";
import { Plus } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { StatusPill, type StatusTone } from "@/components/shared/status-pill";
import { GOALS, type Goal, type GoalStatus } from "@/components/environmental/mock-data";

const STATUS_TONE: Record<GoalStatus, StatusTone> = {
  "On Track": "success",
  "At Risk": "warning",
  Critical: "critical",
  Complete: "info",
};

const FILTERS = ["All", "Active", "Complete"] as const;

function GoalsSection() {
  const [goals, setGoals] = React.useState<Goal[]>(GOALS);
  const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [department, setDepartment] = React.useState("");
  const [deadline, setDeadline] = React.useState("");

  const filtered = goals.filter((g) => {
    if (filter === "Active") return g.status !== "Complete";
    if (filter === "Complete") return g.status === "Complete";
    return true;
  });

  const columns: DataTableColumn<Goal>[] = [
    { header: "Goal", accessor: (g) => <span className="font-medium text-on-surface">{g.name}</span> },
    { header: "Department", accessor: (g) => g.department },
    { header: "Status", accessor: (g) => <StatusPill label={g.status} tone={STATUS_TONE[g.status]} /> },
    {
      header: "Progress",
      accessor: (g) => (
        <div className="flex items-center gap-2">
          <Progress value={g.progress} className="w-24" />
          <span className="font-variant-numeric-tabular text-label-sm text-on-surface-variant">
            {g.progress}%
          </span>
        </div>
      ),
    },
    { header: "Deadline", accessor: (g) => <span className="font-mono text-[13px]">{g.deadline}</span> },
  ];

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setGoals((prev) => [
      { id: `g${prev.length + 1}`, name, department: department || "Unassigned", status: "On Track", progress: 0, deadline: deadline || "TBD" },
      ...prev,
    ]);
    setName("");
    setDepartment("");
    setDeadline("");
    setOpen(false);
  }

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between border-b-0">
        <CardTitle>Sustainability Goals</CardTitle>
        <Button size="sm" onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4" />
          New Goal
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

      <DataTable columns={columns} data={filtered} keyExtractor={(g) => g.id} emptyMessage="No goals in this view yet." />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create sustainability goal</DialogTitle>
            <DialogDescription>Add a new target for a department to track.</DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={handleCreate}>
            <div>
              <Label htmlFor="goal-name">Goal name</Label>
              <Input id="goal-name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5" required />
            </div>
            <div>
              <Label htmlFor="goal-dept">Department</Label>
              <Input id="goal-dept" value={department} onChange={(e) => setDepartment(e.target.value)} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="goal-deadline">Deadline</Label>
              <Input id="goal-deadline" placeholder="e.g. Dec 2026" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="mt-1.5" />
            </div>
            <Button type="submit" className="w-full">
              Create Goal
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

export { GoalsSection };
