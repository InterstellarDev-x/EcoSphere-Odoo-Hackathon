import * as React from "react";
import { MoreVertical, CheckCheck } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import { cn } from "@/lib/utils";
import { NOTIFICATIONS, FILTERS, type NotificationItem } from "@/components/notifications/mock-data";

const PAGE_SIZE = 5;

function NotificationsList() {
  const [items, setItems] = React.useState<NotificationItem[]>(NOTIFICATIONS);
  const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("All Notifications");
  const [visible, setVisible] = React.useState(PAGE_SIZE);

  const filtered = items.filter((n) => filter === "All Notifications" || n.category === filter);
  const visibleItems = filtered.slice(0, visible);

  function markRead(id: string) {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between border-b-0">
        <CardTitle>All Notifications</CardTitle>
        <Button size="sm" variant="secondary" onClick={markAllRead}>
          <CheckCheck className="h-4 w-4" />
          Mark all as read
        </Button>
      </CardHeader>

      <div className="flex gap-2 overflow-x-auto px-4 pb-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => {
              setFilter(f);
              setVisible(PAGE_SIZE);
            }}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 text-label-sm transition-colors",
              filter === f
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-outline-variant text-on-surface-variant hover:border-outline",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="divide-y divide-outline-variant">
        {visibleItems.length === 0 && (
          <EmptyState size="sm" heading="No notifications" description="You're all caught up in this category." className="m-4 border-0" />
        )}
        {visibleItems.map((n) => {
          const Icon = n.icon;
          return (
            <div
              key={n.id}
              onClick={() => markRead(n.id)}
              className={cn(
                "flex cursor-pointer items-start gap-3.5 px-4 py-3.5 transition-colors hover:bg-surface-container-high/60",
                !n.read && "bg-primary/[0.03]",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  n.read ? "bg-surface-container-high text-on-surface-variant" : "bg-primary/10 text-primary",
                )}
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className={cn("text-label-md", !n.read ? "font-semibold text-on-surface" : "text-on-surface")}>
                    {n.title}
                  </p>
                  <Badge variant="neutral">{n.category}</Badge>
                  {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                </div>
                <p className="mt-0.5 text-label-sm text-on-surface-variant">{n.description}</p>
              </div>
              <span className="shrink-0 whitespace-nowrap text-label-sm text-on-surface-variant">{n.timestamp}</span>
              <button
                onClick={(e) => e.stopPropagation()}
                className="shrink-0 rounded-md p-1 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>

      {visible < filtered.length && (
        <div className="flex justify-center border-t border-outline-variant p-4">
          <Button variant="secondary" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
            Load More
          </Button>
        </div>
      )}
    </Card>
  );
}

export { NotificationsList };
