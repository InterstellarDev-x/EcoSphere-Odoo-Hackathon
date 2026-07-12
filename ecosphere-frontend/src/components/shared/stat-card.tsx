import * as React from "react";
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

type Accent = "primary" | "secondary" | "tertiary" | "gamification" | "neutral";

const accentClasses: Record<Accent, { icon: string; border: string; progress: string }> = {
  primary: { icon: "bg-primary/10 text-primary", border: "border-l-primary", progress: "bg-primary" },
  secondary: {
    icon: "bg-secondary/10 text-secondary",
    border: "border-l-secondary",
    progress: "bg-secondary",
  },
  tertiary: {
    icon: "bg-tertiary/10 text-tertiary",
    border: "border-l-tertiary",
    progress: "bg-tertiary",
  },
  gamification: {
    icon: "bg-gamification/10 text-gamification",
    border: "border-l-gamification",
    progress: "bg-gamification",
  },
  neutral: {
    icon: "bg-surface-container-high text-on-surface-variant",
    border: "border-l-outline-variant",
    progress: "bg-on-surface-variant",
  },
};

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: React.ReactNode;
  unit?: string;
  trend?: { value: string; direction: "up" | "down"; positive?: boolean };
  progress?: number;
  accent?: Accent;
  loading?: boolean;
  className?: string;
}

function StatCard({
  icon: Icon,
  label,
  value,
  unit,
  trend,
  progress,
  accent = "primary",
  loading = false,
  className,
}: StatCardProps) {
  const a = accentClasses[accent];

  if (loading) {
    return (
      <Card className={cn("border-l-2 border-l-outline-variant p-4", className)}>
        <div className="flex items-center justify-between">
          <Skeleton className="h-9 w-9 rounded-lg" />
          <Skeleton className="h-4 w-10 rounded" />
        </div>
        <Skeleton className="mt-4 h-3 w-24 rounded" />
        <Skeleton className="mt-2 h-7 w-20 rounded" />
        {progress !== undefined && <Skeleton className="mt-3 h-1.5 w-full rounded-full" />}
      </Card>
    );
  }

  const TrendIcon = trend?.direction === "up" ? TrendingUp : TrendingDown;
  const trendPositive = trend?.positive ?? trend?.direction === "up";

  return (
    <Card className={cn("border-l-2 p-4", a.border, className)}>
      <div className="flex items-start justify-between">
        <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg", a.icon)}>
          <Icon className="h-5 w-5" strokeWidth={1.5} />
        </div>
        {trend && (
          <span
            className={cn(
              "flex items-center gap-1 text-label-sm",
              trendPositive ? "text-primary" : "text-error",
            )}
          >
            <TrendIcon className="h-3.5 w-3.5" strokeWidth={2} />
            {trend.value}
          </span>
        )}
      </div>

      <p className="mt-4 text-label-sm text-on-surface-variant">{label}</p>
      <p className="mt-1 flex items-baseline gap-1 font-variant-numeric-tabular text-h2 text-on-surface">
        {value}
        {unit && <span className="text-body-md text-on-surface-variant">{unit}</span>}
      </p>

      {progress !== undefined && (
        <Progress value={progress} colorClassName={a.progress} className="mt-3" />
      )}
    </Card>
  );
}

export { StatCard };
export type { Accent as StatCardAccent };
