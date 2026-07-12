import * as React from "react";
import { Upload } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

const SWATCHES = ["#4be277", "#3B82F6", "#8B5CF6", "#F97316", "#EF4444"];

function OrganizationSection() {
  const [advancedMode, setAdvancedMode] = React.useState(false);
  const [color, setColor] = React.useState(SWATCHES[0]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="border-b-0">
          <CardTitle>Branding</CardTitle>
          <CardDescription>Customize how EcoSphere appears across your organization</CardDescription>
        </CardHeader>
        <div className="space-y-5 p-4 pt-0">
          <div className="flex items-center gap-4 rounded-lg border border-dashed border-outline-variant p-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-surface-container-high text-on-surface-variant">
              <Upload className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-label-md text-on-surface">Upload company logo</p>
              <p className="text-label-sm text-on-surface-variant">PNG or SVG, up to 2MB</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="org-name">Company Name</Label>
              <Input id="org-name" defaultValue="EcoSphere Industries" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="org-industry">Industry</Label>
              <Select defaultValue="manufacturing">
                <SelectTrigger id="org-industry" className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="manufacturing">Manufacturing</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                  <SelectItem value="finance">Financial Services</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label>Accent Color</Label>
            <div className="mt-2 flex gap-2">
              {SWATCHES.map((sw) => (
                <button
                  key={sw}
                  onClick={() => setColor(sw)}
                  className="h-8 w-8 rounded-full ring-offset-2 ring-offset-surface-container transition-all"
                  style={{ backgroundColor: sw, outline: color === sw ? `2px solid ${sw}` : "none", outlineOffset: 2 }}
                />
              ))}
            </div>
          </div>

          <Button>Save Changes</Button>
        </div>
      </Card>

      <Card className="border-primary/30 bg-primary/5">
        <div className="flex items-center justify-between p-4">
          <div>
            <p className="text-label-md font-medium text-on-surface">Advanced Mode</p>
            <p className="text-label-sm text-on-surface-variant">Unlock granular controls across every module</p>
          </div>
          <Switch checked={advancedMode} onCheckedChange={setAdvancedMode} />
        </div>
      </Card>
    </div>
  );
}

export { OrganizationSection };
