import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { UPCOMING_DEADLINES } from "@/components/dashboard/mock-data";

function UpcomingDeadlines() {
  return (
    <Card>
      <CardHeader className="border-b-0">
        <CardTitle>Upcoming Deadlines</CardTitle>
      </CardHeader>
      <div className="space-y-3 p-4 pt-0">
        {UPCOMING_DEADLINES.map((d) => (
          <div key={d.title} className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg border border-outline-variant bg-surface-container-low">
              <span className="text-label-sm font-semibold leading-none text-primary">{d.day}</span>
              <span className="text-[10px] uppercase tracking-wide text-on-surface-variant">{d.month}</span>
            </div>
            <div className="min-w-0">
              <p className="truncate text-label-md text-on-surface">{d.title}</p>
              <p className="truncate text-label-sm text-on-surface-variant">{d.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export { UpcomingDeadlines };
