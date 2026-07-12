import { AlertTriangle, Clock, Sparkles } from "lucide-react";
import { StatCard } from "@/components/shared/stat-card";
import { Card } from "@/components/ui/card";
import { NotificationsList } from "@/components/notifications/NotificationsList";
import { NOTIFICATION_QUICK_STATS } from "@/components/notifications/mock-data";

export default function Notifications() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard icon={AlertTriangle} label="Critical" value={NOTIFICATION_QUICK_STATS.critical} accent="gamification" />
        <StatCard icon={Clock} label="Pending" value={NOTIFICATION_QUICK_STATS.pending} accent="secondary" />
        <Card className="flex items-center gap-3 border-primary/30 bg-primary/5 p-4 sm:col-span-1">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Sparkles className="h-5 w-5" strokeWidth={1.5} />
          </span>
          <div>
            <p className="text-label-md font-medium text-on-surface">Achievement Unlocked</p>
            <p className="text-label-sm text-on-surface-variant">Carbon Champion badge earned this week</p>
          </div>
        </Card>
      </div>

      <NotificationsList />
    </div>
  );
}
