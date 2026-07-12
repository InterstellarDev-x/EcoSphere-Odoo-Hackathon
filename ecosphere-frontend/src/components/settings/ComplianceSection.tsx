import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { EMISSION_FACTORS } from "@/components/settings/mock-data";

function ComplianceSection() {
  return (
    <Card>
      <CardHeader className="border-b-0">
        <CardTitle>Emission Factor Library</CardTitle>
        <CardDescription>Used across the Environmental module's carbon calculator</CardDescription>
      </CardHeader>
      <div className="divide-y divide-outline-variant px-4">
        {EMISSION_FACTORS.map((ef) => {
          const Icon = ef.icon;
          return (
            <div key={ef.id} className="flex items-center gap-4 py-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-container-high text-on-surface-variant">
                <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-label-md text-on-surface">{ef.label}</p>
                <p className="text-label-sm text-on-surface-variant">{ef.unit}</p>
              </div>
              <Input type="number" step="0.01" defaultValue={ef.value} className="w-28 text-right" />
            </div>
          );
        })}
      </div>
      <div className="h-4" />
    </Card>
  );
}

export { ComplianceSection };
