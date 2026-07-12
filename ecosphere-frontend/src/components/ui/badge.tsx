import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-label-sm uppercase tracking-wide",
  {
    variants: {
      variant: {
        neutral: "border-outline-variant bg-surface-container-high text-on-surface-variant",
        primary: "border-primary/30 bg-primary/10 text-primary",
        secondary: "border-secondary/30 bg-secondary/10 text-secondary",
        tertiary: "border-tertiary/30 bg-tertiary/10 text-tertiary",
        gamification: "border-gamification/30 bg-gamification/10 text-gamification",
        error: "border-error/30 bg-error/10 text-error",
        success: "border-primary/30 bg-primary/10 text-primary",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}

export { Badge, badgeVariants };
