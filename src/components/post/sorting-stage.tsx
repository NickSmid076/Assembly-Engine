"use client";

import { PauseButton } from "@/components/ui/stage";
import { cn } from "@/lib/cn";
import { useSorting } from "./logic";

export function SortingStage() {
  const v = useSorting();
  const lists = [
    { name: "Hand over", tone: "text-success", cards: v.sortA },
    { name: "Keep with a person", tone: "text-warning", cards: v.sortB },
  ];
  return (
    <figure
      {...v.stage}
      className="flex flex-col gap-6 rounded-lg bg-sky p-5 sm:p-8"
    >
      <div className="flex min-h-12 items-start justify-between gap-4">
        <p className="text-[15px] text-ink-600">
          Sorting
          <span
            key={v.sortNow}
            className="in block text-[24px] leading-[1.2] font-medium tracking-[-0.03em] text-ink"
          >
            {v.sortNow}
          </span>
        </p>
        <PauseButton
          paused={v.paused}
          onToggle={v.toggle}
          className="-mt-2 -mr-2 border-transparent text-ink-600 hover:bg-white hover:text-ink"
        />
      </div>
      <div className="grid gap-x-4 gap-y-6 md:grid-cols-2">
        {lists.map((l) => (
          <div key={l.name} className="flex flex-col gap-2">
            <span className={cn("pb-1 text-[16px] font-semibold", l.tone)}>
              {l.name}
            </span>
            {l.cards.map((c) => (
              <div
                key={c.title}
                className="fade flex flex-col gap-0.5 rounded-md bg-white px-4 py-3"
                data-on={c.op === 1}
                style={{ opacity: c.op }}
              >
                <span className="text-[16px] font-semibold">{c.title}</span>
                <span className="text-[15px] text-ink-600">{c.why}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <figcaption className="text-[14px] text-ink-700">
        Eight office tasks, sorted with the three questions further down.
      </figcaption>
    </figure>
  );
}
