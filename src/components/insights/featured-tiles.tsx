"use client";

import { PauseButton } from "@/components/ui/stage";
import { cn } from "@/lib/cn";
import { useStage } from "@/lib/use-stage";

/** Forty modules, three of them ink: the few jobs that stay with a person. */
export function FeaturedTiles() {
  const v = useStage();
  return (
    <div {...v.stage} className="flex w-full flex-col gap-3">
      <div className="grid grid-cols-8 gap-2 sm:gap-3" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => {
          const person = [11, 20, 29].includes(i);
          return (
            <span
              key={i}
              className={cn(
                "aspect-square rounded-full",
                person ? "bg-ink" : "tile bg-signal",
              )}
              style={{ animationDelay: `${((i * 15) % 39) / 10}s` }}
            />
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-[14px] text-ink-700">
          Blue: hand over. Dark: keep with a person.
        </span>
        <PauseButton
          paused={v.paused}
          onToggle={v.toggle}
          className="-mr-3 border-transparent text-ink-600 hover:bg-white hover:text-ink"
        />
      </div>
    </div>
  );
}
