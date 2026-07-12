import * as React from "react";
import { Calculator } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { CALCULATOR_ACTIVITIES } from "@/components/environmental/mock-data";

function CarbonCalculator() {
  const [activity, setActivity] = React.useState(CALCULATOR_ACTIVITIES[0].value);
  const [quantity, setQuantity] = React.useState(10);

  const factor = CALCULATOR_ACTIVITIES.find((a) => a.value === activity)?.factor ?? 0;
  const result = factor * quantity;
  const progress = Math.min(100, (result / 1000) * 100);

  return (
    <Card>
      <CardHeader className="flex-row items-center gap-3 border-b-0">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Calculator className="h-4.5 w-4.5" strokeWidth={1.5} />
        </div>
        <div>
          <CardTitle>Carbon Calculator</CardTitle>
          <CardDescription>Estimate emissions for a given activity</CardDescription>
        </div>
      </CardHeader>
      <div className="space-y-4 p-4 pt-0">
        <div>
          <Label htmlFor="activity">Activity Type</Label>
          <Select value={activity} onValueChange={setActivity}>
            <SelectTrigger id="activity" className="mt-1.5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CALCULATOR_ACTIVITIES.map((a) => (
                <SelectItem key={a.value} value={a.value}>
                  {a.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="quantity">Quantity</Label>
          <Input
            id="quantity"
            type="number"
            min={0}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value) || 0)}
            className="mt-1.5"
          />
        </div>

        <div className="rounded-lg border border-outline-variant bg-surface-container-low p-4">
          <p className="text-label-sm text-on-surface-variant">Estimated Emissions</p>
          <p className="mt-1 font-variant-numeric-tabular text-h2 text-primary">
            {result.toLocaleString(undefined, { maximumFractionDigits: 1 })}
            <span className="ml-1 text-body-md text-on-surface-variant">kg CO₂e</span>
          </p>
          <Progress value={progress} className="mt-3" glow />
        </div>
      </div>
    </Card>
  );
}

export { CarbonCalculator };
