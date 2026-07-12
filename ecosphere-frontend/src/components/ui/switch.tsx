import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "peer inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-outline-variant bg-surface-container-high transition-colors data-[state=checked]:border-primary data-[state=checked]:bg-primary",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          "pointer-events-none block h-4 w-4 translate-x-1 rounded-full bg-on-surface-variant shadow-sm transition-transform data-[state=checked]:translate-x-6 data-[state=checked]:bg-on-primary",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
