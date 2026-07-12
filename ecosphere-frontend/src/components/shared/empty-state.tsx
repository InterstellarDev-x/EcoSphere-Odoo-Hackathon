import { type LucideIcon, Inbox } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface EmptyStateAction {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
}

interface EmptyStateProps {
  icon?: LucideIcon;
  eyebrow?: string;
  heading: string;
  description?: string;
  actions?: EmptyStateAction[];
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: { wrap: "py-8", icon: "h-9 w-9", heading: "text-body-lg" },
  md: { wrap: "py-14", icon: "h-12 w-12", heading: "text-h3" },
  lg: { wrap: "py-20", icon: "h-14 w-14", heading: "text-h2" },
};

function EmptyState({
  icon: Icon = Inbox,
  eyebrow,
  heading,
  description,
  actions,
  size = "md",
  className,
}: EmptyStateProps) {
  const s = sizeClasses[size];
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-dashed border-outline-variant px-6 text-center",
        s.wrap,
        className,
      )}
    >
      <div className={cn("flex items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant", s.icon, "mb-4 p-3")}>
        <Icon className="h-full w-full" strokeWidth={1.5} />
      </div>
      {eyebrow && (
        <span className="mb-2 rounded-full border border-outline-variant bg-surface-container-high px-2.5 py-1 text-label-sm uppercase tracking-wide text-on-surface-variant">
          {eyebrow}
        </span>
      )}
      <h3 className={cn(s.heading, "text-on-surface")}>{heading}</h3>
      {description && <p className="mt-2 max-w-sm text-body-md text-on-surface-variant">{description}</p>}
      {actions && actions.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {actions.map((a) => (
            <Button key={a.label} variant={a.variant ?? "primary"} onClick={a.onClick}>
              {a.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}

export { EmptyState };
