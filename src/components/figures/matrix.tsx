import { cn } from "@/lib/cn";
import { Fig, type FigText } from "./fig";

/** A comparison. On small screens each row becomes a card, so nothing scrolls sideways. */
export function Matrix({
  head,
  rows,
  focus,
  ...fig
}: FigText & {
  head: string[];
  rows: string[][];
  /** Column that gets the blue ground. */
  focus?: number;
}) {
  const cols = { "--cols": `1.1fr repeat(${head.length - 1}, 1.2fr)` };
  return (
    <Fig tone="plain" {...fig}>
      <div role="table" aria-label={fig.title} style={cols}>
        <div
          role="row"
          className="matrix-row text-[15px] font-semibold text-ink-600 max-md:sr-only"
        >
          {head.map((h, i) => (
            <span
              key={h}
              role="columnheader"
              className={cn(
                "px-4 py-3 first:pl-0",
                i === focus && "rounded-t-md bg-sky text-ink",
              )}
            >
              {h}
            </span>
          ))}
        </div>
        <div role="rowgroup" className="rvs">
          {rows.map((r) => (
            <div
              key={r[0]}
              role="row"
              className="matrix-row border-t border-ink-200 max-md:py-5"
            >
              {r.map((cell, i) => (
                <span
                  key={head[i]}
                  role={i ? "cell" : "rowheader"}
                  className={cn(
                    "text-[16px] leading-[1.45] md:px-4 md:py-4 md:first:pl-0",
                    i === 0 && "text-[18px] font-semibold tracking-[-0.015em]",
                    i === focus &&
                      "bg-sky font-medium max-md:rounded-md max-md:p-3",
                  )}
                >
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="block text-[13px] font-normal text-ink-600 md:hidden"
                    >
                      {head[i]}
                    </span>
                  )}
                  {cell}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Fig>
  );
}
