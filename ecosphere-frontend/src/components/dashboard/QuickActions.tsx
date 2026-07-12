import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { QUICK_ACTIONS } from "@/components/dashboard/mock-data";

function QuickActions() {
  return (
    <Card>
      <CardHeader className="border-b-0">
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <div className="grid grid-cols-2 gap-3 p-4 pt-0">
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              type="button"
              className="flex flex-col items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-low py-4 text-on-surface-variant transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Icon className="h-5 w-5" strokeWidth={1.5} />
              <span className="text-label-sm">{action.label}</span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}

export { QuickActions };
