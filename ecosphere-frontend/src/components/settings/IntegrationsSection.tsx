import * as React from "react";
import { Copy, Check, KeyRound } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

const API_KEY = "esph_live_sk_4f8a2b91c7d3e6f0a1b2c3d4e5f6";

function maskKey(key: string) {
  return `${key.slice(0, 12)}${"•".repeat(12)}${key.slice(-4)}`;
}

function IntegrationsSection() {
  const [sso, setSso] = React.useState(true);
  const [copied, setCopied] = React.useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(API_KEY);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex-row items-center gap-3 border-b-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <KeyRound className="h-4.5 w-4.5" strokeWidth={1.5} />
          </span>
          <div>
            <CardTitle>API Credentials</CardTitle>
            <CardDescription>Use this key to authenticate server-to-server requests</CardDescription>
          </div>
        </CardHeader>
        <div className="p-4 pt-0">
          <div className="flex items-center justify-between gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest px-4 py-3">
            <code className="truncate font-mono text-[13px] text-on-surface-variant">{maskKey(API_KEY)}</code>
            <Button size="sm" variant="secondary" onClick={handleCopy}>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between p-4">
          <div>
            <p className="text-label-md font-medium text-on-surface">SSO Enforcement</p>
            <p className="text-label-sm text-on-surface-variant">Require single sign-on for all team members</p>
          </div>
          <Switch checked={sso} onCheckedChange={setSso} />
        </div>
      </Card>
    </div>
  );
}

export { IntegrationsSection };
