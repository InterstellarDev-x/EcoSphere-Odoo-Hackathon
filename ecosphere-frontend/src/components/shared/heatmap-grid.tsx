import * as React from "react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface HeatmapCell {
  value: number;
  label: string;
}

interface HeatmapGridProps {
  rows: string[];
  columns: string[];
  cells: HeatmapCell[][];
  colorClassName?: (value: number) => string;
  className?: string;
}

function defaultColor(value: number) {
  if (value >= 80) return "bg-error/70 text-on-error";
  if (value >= 55) return "bg-gamification/60 text-on-gamification";
  if (value >= 30) return "bg-primary/40 text-on-primary-container";
  return "bg-surface-container-high text-on-surface-variant";
}

function HeatmapGrid({ rows, columns, cells, colorClassName = defaultColor, className }: HeatmapGridProps) {
  return (
    <TooltipProvider delayDuration={150}>
      <div className={cn("overflow-x-auto", className)}>
        <div className="grid gap-1.5" style={{ gridTemplateColumns: `160px repeat(${columns.length}, minmax(48px, 1fr))` }}>
          <div />
          {columns.map((c) => (
            <div key={c} className="truncate px-1 text-center text-label-sm text-on-surface-variant">
              {c}
            </div>
          ))}
          {rows.map((row, ri) => (
            <React.Fragment key={row}>
              <div className="flex items-center truncate pr-2 text-label-sm text-on-surface-variant">{row}</div>
              {cells[ri]?.map((cell, ci) => (
                <Tooltip key={ci}>
                  <TooltipTrigger asChild>
                    <div
                      className={cn(
                        "flex h-10 items-center justify-center rounded-md text-label-sm font-medium transition-transform hover:scale-105",
                        colorClassName(cell.value),
                      )}
                    >
                      {cell.value}
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>{cell.label}</TooltipContent>
                </Tooltip>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </TooltipProvider>
  );
}

export { HeatmapGrid };
