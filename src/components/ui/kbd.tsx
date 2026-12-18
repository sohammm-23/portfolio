import * as React from "react";

import { cn } from "@/lib/utils";

/** Small keyboard-key chip, styled to sit next to our buttons and nav items. */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex h-[19px] min-w-[19px] items-center justify-center rounded-[5px] border border-rule bg-surface px-1 font-mono text-[10px] font-medium leading-none tracking-[0.02em] text-faint",
        className,
      )}
      {...props}
    />
  );
}

export { Kbd };
