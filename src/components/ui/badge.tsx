import * as React from "react";
import { cn } from "@/lib/utils";

function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-background px-3 py-1 text-xs text-muted transition-colors hover:border-accent/30 hover:text-foreground",
        className
      )}
      {...props}
    />
  );
}

export { Badge };
