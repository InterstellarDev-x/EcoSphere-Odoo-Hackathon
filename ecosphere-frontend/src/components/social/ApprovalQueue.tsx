import * as React from "react";
import { Check, X } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { PENDING_ACTIVITIES, type PendingActivity } from "@/components/social/mock-data";

function ApprovalQueue() {
  const [items, setItems] = React.useState<PendingActivity[]>(PENDING_ACTIVITIES);

  function resolve(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <Card>
      <CardHeader className="border-b-0">
        <CardTitle>Approval Queue</CardTitle>
        <CardDescription>Volunteering, training, and giving activity awaiting sign-off</CardDescription>
      </CardHeader>
      <div className="space-y-3 p-4 pt-0">
        {items.length === 0 && (
          <EmptyState size="sm" heading="All caught up" description="No pending activity requires approval." />
        )}
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 rounded-lg border border-outline-variant bg-surface-container-low p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <div className="mb-1.5 flex items-center gap-2">
                <Badge variant="secondary">{item.category}</Badge>
                <span className="text-label-sm text-on-surface-variant">{item.timestamp}</span>
              </div>
              <p className="text-label-md font-medium text-on-surface">{item.title}</p>
              <p className="text-body-md text-on-surface-variant">{item.description}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Button size="sm" variant="destructive" onClick={() => resolve(item.id)}>
                <X className="h-4 w-4" />
                Reject
              </Button>
              <Button size="sm" onClick={() => resolve(item.id)}>
                <Check className="h-4 w-4" />
                Approve
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export { ApprovalQueue };
