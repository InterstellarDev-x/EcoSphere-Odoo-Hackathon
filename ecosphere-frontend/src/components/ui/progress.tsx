import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  colorClassName?: string;
  glow?: boolean;
  trackClassName?: string;
}

function Progress({
  value,
  max = 100,
  colorClassName = "bg-primary",
  trackClassName,
  glow = false,
  className,
  ...props
}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-surface-container-high", trackClassName, className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemax={max}
      {...props}
    >
      <div
        className={cn(
          "h-full rounded-full transition-[width] duration-500 ease-out",
          colorClassName,
          glow && "shadow-[0_0_8px_currentColor]",
        )}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export { Progress };
