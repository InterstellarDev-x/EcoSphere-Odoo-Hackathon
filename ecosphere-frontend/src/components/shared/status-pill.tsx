import { cn } from "@/lib/utils";

type StatusTone = "success" | "warning" | "critical" | "info" | "neutral";

const toneClasses: Record<StatusTone, string> = {
  success: "border-primary/30 bg-primary/10 text-primary",
  warning: "border-gamification/30 bg-gamification/10 text-gamification",
  critical: "border-error/30 bg-error/10 text-error",
  info: "border-secondary/30 bg-secondary/10 text-secondary",
  neutral: "border-outline-variant bg-surface-container-high text-on-surface-variant",
};

function StatusPill({
  label,
  tone = "neutral",
  className,
}: {
  label: string;
  tone?: StatusTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-label-sm font-medium",
        toneClasses[tone],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

export { StatusPill };
export type { StatusTone };
