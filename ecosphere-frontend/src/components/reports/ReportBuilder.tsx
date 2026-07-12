import * as React from "react";
import { FileText, FileSpreadsheet, Table as TableIcon, SlidersHorizontal } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { REPORT_TEMPLATES, DEPARTMENT_TAGS, ESG_PILLARS } from "@/components/reports/mock-data";

const EXPORT_OPTIONS = [
  { label: "PDF", icon: FileText },
  { label: "Excel", icon: FileSpreadsheet },
  { label: "CSV", icon: TableIcon },
];

function ReportBuilder() {
  const [template, setTemplate] = React.useState(REPORT_TEMPLATES[0].value);
  const [departments, setDepartments] = React.useState<string[]>(["Operations"]);
  const [pillars, setPillars] = React.useState<string[]>(["environmental", "social", "governance"]);

  function toggleDepartment(dep: string) {
    setDepartments((prev) => (prev.includes(dep) ? prev.filter((d) => d !== dep) : [...prev, dep]));
  }

  function togglePillar(id: string) {
    setPillars((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  }

  return (
    <Card>
      <CardHeader className="flex-row items-center gap-3 border-b-0">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <SlidersHorizontal className="h-4.5 w-4.5" strokeWidth={1.5} />
        </div>
        <div>
          <CardTitle>Custom Report Builder</CardTitle>
          <CardDescription>Configure scope, then generate or export</CardDescription>
        </div>
      </CardHeader>

      <div className="space-y-5 p-4 pt-0">
        <div>
          <Label htmlFor="template">Report Template</Label>
          <Select value={template} onValueChange={setTemplate}>
            <SelectTrigger id="template" className="mt-1.5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {REPORT_TEMPLATES.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>Departments</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {DEPARTMENT_TAGS.map((dep) => (
              <button
                key={dep}
                type="button"
                onClick={() => toggleDepartment(dep)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-label-sm transition-colors",
                  departments.includes(dep)
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-outline-variant text-on-surface-variant hover:border-outline",
                )}
              >
                {dep}
              </button>
            ))}
          </div>
        </div>

        <div>
          <Label>ESG Pillars</Label>
          <div className="mt-2 space-y-2.5">
            {ESG_PILLARS.map((p) => (
              <label key={p.id} className="flex items-center gap-2.5 text-label-md text-on-surface">
                <Checkbox checked={pillars.includes(p.id)} onCheckedChange={() => togglePillar(p.id)} />
                {p.label}
              </label>
            ))}
          </div>
        </div>

        <Button className="w-full">Generate Report</Button>

        <div className="grid grid-cols-3 gap-2 border-t border-outline-variant pt-4">
          {EXPORT_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.label}
                type="button"
                className="flex flex-col items-center gap-1.5 rounded-lg border border-outline-variant py-3 text-on-surface-variant transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
                <span className="text-label-sm">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </Card>
  );
}

export { ReportBuilder };
