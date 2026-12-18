import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Page-width wrapper: 1200px of content, or 1280px for stages. */
export function Container({
  wide,
  className,
  ...props
}: ComponentProps<"div"> & { wide?: boolean }) {
  return (
    <div
      className={cn(
        "mx-auto px-6",
        wide ? "max-w-332" : "max-w-312",
        className,
      )}
      {...props}
    />
  );
}
