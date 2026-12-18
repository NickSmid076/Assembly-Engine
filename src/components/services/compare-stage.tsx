"use client";

import { MoreLink } from "@/components/shared/more-link";
import { PauseButton } from "@/components/ui/stage";
import { useCompare } from "./logic";

export function CompareStage() {
  const v = useCompare();
  return (
    <div
      {...v.stage}
      className="grid gap-x-16 gap-y-10 lg:grid-cols-[1.15fr_1fr]"
    >
      <div className="flex flex-col" role="group" aria-label="Choose a problem">
        {v.probs.map((p) => (
          <button
            key={p.label}
            className="tab relative min-h-16 cursor-pointer border-t border-white/16 py-4 text-left text-[20px] leading-[1.3] font-medium tracking-[-0.02em] text-on-dark-muted hover:text-on-dark aria-pressed:text-on-dark"
            type="button"
            onClick={p.pick}
            aria-pressed={p.pressed}
          >
            <span
              aria-hidden="true"
              className="link-fill-x absolute inset-x-0 -top-px h-0.5 bg-signal-dark"
              data-full={p.pressed}
            />
            {p.label}
          </button>
        ))}
      </div>
      <div className="window flex flex-col gap-4 self-start rounded-lg p-6 text-ink sm:p-8 lg:sticky lg:top-24">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[15px] text-ink-600">Start with</span>
          <PauseButton
            paused={v.paused}
            onToggle={v.toggle}
            className="-my-2 -mr-2 border-transparent text-ink-600 hover:bg-ink-50 hover:text-ink"
          />
        </div>
        <span className="text-[length:clamp(30px,3vw,42px)] leading-[1.08] font-medium tracking-[-0.04em] text-signal">
          {v.prService}
        </span>
        <p className="min-h-27 text-[18px] leading-[1.5] text-ink-700">
          {v.prWhy}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink-100 pt-4">
          <span className="text-[15px] text-ink-600">Starter from €500</span>
          <MoreLink href={v.prHref}>See this service</MoreLink>
        </div>
      </div>
    </div>
  );
}
