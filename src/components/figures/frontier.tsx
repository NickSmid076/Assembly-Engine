"use client";

import { Window } from "@/components/ui/window";
import { cn } from "@/lib/cn";
import { useStage } from "@/lib/use-stage";
import { FigCaption } from "./fig";

// Coordinates on a 900 by 440 field. The line runs from top to bottom.
const LINE =
  "M470 0 L430 46 L540 92 L400 140 L500 190 L360 238 L520 288 L450 330 L570 372 L440 410 L480 440";
const TASKS = [
  { text: "Draft a reminder email", inside: true, x: 30, y: 24 },
  { text: "Tax position on unusual facts", inside: false, x: 610, y: 52 },
  { text: "Summarise a 20-page contract", inside: true, x: 70, y: 132 },
  { text: "Advice on an ambiguous clause", inside: false, x: 586, y: 172 },
  { text: "Classify incoming documents", inside: true, x: 24, y: 246 },
  { text: "Judge a client’s risk profile", inside: false, x: 620, y: 290 },
  { text: "First draft of a client update", inside: true, x: 90, y: 352 },
];

/** Tasks drift from the middle to their side of a jagged line. */
export function Frontier() {
  const v = useStage();
  const at = v.reduce ? TASKS.length : v.sec % (TASKS.length + 5);
  return (
    <figure className="flex flex-col gap-4">
      <Window
        v={v}
        title="Your firm’s jagged frontier"
        note="Example tasks, not from the study"
      >
        <div className="grid gap-3 graph:relative graph:mx-auto graph:block graph:h-110 graph:w-225">
          <svg
            aria-hidden="true"
            viewBox="0 0 900 440"
            className="absolute inset-0 hidden graph:block"
          >
            <path d={`${LINE} L0 440 L0 0 Z`} fill="#e6f4ec" />
            <path d={`${LINE} L900 440 L900 0 Z`} fill="#fdf1e3" />
            <path
              d={LINE}
              fill="none"
              stroke="#0b1b33"
              strokeWidth="3"
              strokeLinejoin="bevel"
            />
          </svg>
          {TASKS.map((t, i) => {
            const placed = at > i;
            return (
              <span
                key={t.text}
                className={cn(
                  "fade rounded-md border-[1.5px] bg-white px-4 py-3 text-[16px] leading-[1.3] font-semibold graph:absolute graph:top-(--y) graph:left-(--x) graph:w-60 graph:translate-x-(--from)",
                  !placed
                    ? "border-ink-200"
                    : t.inside
                      ? "border-success"
                      : "border-warning",
                )}
                style={{
                  "--x": `${t.x}px`,
                  "--y": `${t.y}px`,
                  "--from": placed ? "0px" : `${330 - t.x}px`,
                  opacity: placed ? 1 : 0.88,
                }}
              >
                {t.text}
                <span
                  className={cn(
                    "block text-[14px] font-medium",
                    t.inside ? "text-success" : "text-warning",
                  )}
                >
                  {t.inside ? "Likely inside" : "Likely outside"}
                </span>
              </span>
            );
          })}
        </div>
      </Window>
      <FigCaption caption="Map your own tasks. The line is rarely where you expect it, and every firm has to draw its own." />
    </figure>
  );
}
