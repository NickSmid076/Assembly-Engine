import { cn } from "@/lib/cn";
import { Fig, type FigText } from "./fig";

type Row = {
  label: string;
  value: number;
  /** What to print when the number alone is not right, such as "about 84.5%". */
  show?: string;
  tone?: "main" | "accent" | "warn" | "quiet";
};
const FILL = {
  main: "bg-ink",
  accent: "bg-signal",
  warn: "bg-warning",
  quiet: "bg-ink-400",
};
const TEXT = {
  main: "",
  accent: "text-signal",
  warn: "text-warning",
  quiet: "text-ink-600",
};

/** Bars built from fifty modules. They fill as the figure scrolls into view. */
export function Bars({
  rows,
  max = 100,
  note,
  ...fig
}: FigText & { rows: Row[]; max?: number; note?: string }) {
  return (
    <Fig {...fig}>
      <ul className="flex flex-col gap-7">
        {rows.map((r) => {
          const tone = r.tone ?? "accent";
          return (
            <li key={r.label} className="flex flex-col gap-2.5">
              <span className="flex flex-col justify-between gap-x-6 gap-y-1 sm:flex-row sm:items-end">
                <span className="max-w-120 text-[17px] leading-[1.35] font-medium sm:order-first">
                  {r.label}
                </span>
                <span
                  className={cn(
                    "text-[length:clamp(30px,3.4vw,44px)] leading-none font-medium tracking-[-0.045em] whitespace-nowrap max-sm:order-first",
                    TEXT[tone],
                  )}
                >
                  {r.show ?? `${r.value}%`}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="modules relative block h-9 bg-white/70"
              >
                <span
                  className={cn("grow-x absolute inset-y-0 left-0", FILL[tone])}
                  style={{ width: `${(r.value / max) * 100}%` }}
                />
              </span>
            </li>
          );
        })}
      </ul>
      {note && <p className="text-[15px] leading-[1.5] text-ink-700">{note}</p>}
    </Fig>
  );
}

/** One bar of a hundred marks, cut into shares that add up to the whole. */
export function Shares({
  parts,
  ...fig
}: FigText & { parts: { label: string; value: number }[] }) {
  const shades = [
    "bg-signal",
    "bg-[#5c7fff]",
    "bg-[#8fa7ff]",
    "bg-ink-300",
    "bg-ink",
  ];
  const marks = parts.flatMap((p, i) =>
    Array.from({ length: p.value }, () => shades[i]),
  );
  return (
    <Fig {...fig}>
      <div
        aria-hidden="true"
        className="grid grid-cols-20 gap-1 sm:grid-cols-25 sm:gap-1.5"
      >
        {marks.map((cls, i) => (
          <span key={i} className={cn("aspect-square", cls)} />
        ))}
      </div>
      <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-5">
        {parts.map((p, i) => (
          <li key={p.label} className="flex flex-col gap-1">
            <span aria-hidden="true" className={cn("h-2 w-10", shades[i])} />
            <span className="text-[30px] leading-none font-medium tracking-[-0.04em]">
              {p.value}%
            </span>
            <span className="text-[15px] text-ink-700">{p.label}</span>
          </li>
        ))}
      </ul>
    </Fig>
  );
}
