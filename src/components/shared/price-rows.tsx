import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type PriceRow = {
  price: string;
  when?: string;
  name: string;
  text: ReactNode;
};

/**
 * Prices or steps as full-width rows: the amount, what it buys, what that means.
 * With `active` the rows follow a clock or the scroll, and a line fills above the current one.
 */
export function PriceRows({
  rows,
  active,
}: {
  rows: PriceRow[];
  active?: number;
}) {
  const clocked = active !== undefined;
  return (
    <ol className={cn("border-b border-ink-200", !clocked && "rvs")}>
      {rows.map((s, i) => (
        <li
          key={s.name}
          className={cn(
            "relative grid gap-x-10 gap-y-2 border-t border-ink-200 md:grid-cols-[1fr_1.1fr_1.6fr] md:items-baseline",
            clocked ? "py-6" : "py-7",
          )}
        >
          {clocked && (
            <span
              aria-hidden="true"
              className="link-fill-x absolute inset-x-0 -top-px h-0.5 bg-signal"
              data-full={i === active}
            />
          )}
          <span
            className={cn(
              "text-[length:clamp(34px,3.4vw,48px)] leading-none font-medium tracking-[-0.045em] transition-colors duration-300",
              i === (active ?? 0) && "text-signal",
            )}
          >
            {s.price}
          </span>
          <span className="flex flex-col gap-1">
            <h3 className="text-[19px] font-semibold tracking-[-0.015em]">
              {s.name}
            </h3>
            {s.when && (
              <span className="text-[15px] text-ink-600">{s.when}</span>
            )}
          </span>
          <div className="max-w-115 text-[16px] leading-[1.55] text-ink-600">
            {s.text}
          </div>
        </li>
      ))}
    </ol>
  );
}
