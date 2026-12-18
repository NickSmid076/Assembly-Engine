import { cn } from "@/lib/cn";
import { Fig, type FigText } from "./fig";

type Point = {
  date: string;
  text: string;
  /** "past" lies behind us, "today" is the marker, "advice" is a suggestion and not a deadline. */
  state?: "past" | "today" | "advice" | "key";
};

/** Dates on a vertical line. The line draws itself with the scroll. */
export function DateLine({ points, ...fig }: FigText & { points: Point[] }) {
  return (
    <Fig tone="ink" {...fig}>
      <ol className="relative flex flex-col">
        <span
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[5px] w-0.5 bg-white/16"
        >
          <span className="grow-y absolute inset-0 bg-signal-dark" />
        </span>
        {points.map((p) => (
          <li
            key={p.date + p.text}
            className="relative grid gap-x-8 gap-y-1 py-4 pl-9 sm:grid-cols-[250px_1fr] sm:items-baseline"
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-6 left-0 size-3",
                p.state === "today" && "bg-success-dark",
                p.state === "key" && "bg-signal-dark",
                p.state === "past" && "bg-on-dark-muted",
                p.state === "advice" &&
                  "border border-dashed border-on-dark-muted bg-ink",
                !p.state && "border-2 border-signal-dark bg-ink",
              )}
            />
            <span
              className={cn(
                "text-[length:clamp(22px,2.2vw,28px)] leading-[1.15] font-medium tracking-[-0.035em]",
                p.state === "today" && "text-success-dark",
                p.state === "key" && "text-signal-dark",
                (p.state === "past" || p.state === "advice") &&
                  "text-on-dark-muted",
              )}
            >
              {p.date}
            </span>
            <span className="text-[17px] leading-[1.5]">
              {p.text}
              {p.state === "advice" && (
                <span className="text-on-dark-muted">
                  {" "}
                  Our suggestion, not a deadline.
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>
    </Fig>
  );
}
