"use client";

import { Window } from "@/components/ui/window";
import { cn } from "@/lib/cn";
import { useHero } from "./logic";

const COLUMNS = [
  { name: "Came in", sub: "text-ink-600" },
  { name: "Agent working", sub: "text-signal" },
  { name: "Waiting for you", sub: "text-ink-700" },
  { name: "Done", sub: "text-success" },
];

export function HeroStage() {
  const v = useHero();
  return (
    <Window v={v} title="The agent’s work queue, 09:14">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {COLUMNS.map((col, k) => (
          <div
            key={col.name}
            className={cn(
              "flex flex-col gap-2.5 rounded-lg p-3 md:min-h-72",
              k === 2 ? "bg-sky" : "bg-ink-50",
            )}
          >
            <div className="flex items-baseline justify-between px-1.5 pt-1 pb-1">
              <span className="text-[15px] font-semibold">{col.name}</span>
              <span className="text-[14px] text-ink-600">{v.c[k].length}</span>
            </div>
            {v.c[k].map((c) => (
              <div
                key={c.title}
                className="in flex flex-col gap-1 rounded-md bg-white px-4 py-3 shadow-hover"
              >
                <span className="text-[15px] leading-[1.3] font-semibold">
                  {c.title}
                </span>
                <span className={cn("text-[14px] leading-[1.4]", col.sub)}>
                  {c.sub}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-baseline gap-x-12 gap-y-3">
        <span className="flex items-baseline gap-3">
          <span className="text-[40px] leading-none font-medium tracking-[-0.04em] tabular-nums">
            {v.handled}
          </span>
          <span className="text-[15px] text-ink-600">
            routine tasks handled today
          </span>
        </span>
        <span className="flex items-baseline gap-3">
          <span className="text-[40px] leading-none font-medium tracking-[-0.04em] text-success">
            0
          </span>
          <span className="text-[15px] text-ink-600">
            sent without a person saying yes
          </span>
        </span>
      </div>
      <p className="mt-5 text-[14px] text-ink-600">
        Seven example tasks moving through the queue. The agent only acts on a
        card after a person has approved it in the blue column.
      </p>
    </Window>
  );
}
