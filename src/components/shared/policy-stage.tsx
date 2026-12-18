"use client";

import { useState } from "react";
import { PauseButton } from "@/components/ui/stage";
import { useScrollStep } from "@/components/ui/pin";
import { L, useStage } from "@/lib/use-stage";

export type Situation = [
  label: string,
  verdict: string,
  why: string,
  tone: "good" | "check" | "stop",
];
const COLOR = { good: L.green, check: L.amber, stop: L.red };

/** Pick a situation, read the verdict. Inside a `Pin` the scroll picks. */
export function PolicyStage({
  situations,
  speaker = "The policy says",
  note,
}: {
  situations: Situation[];
  speaker?: string;
  note: string;
}) {
  const v = useStage();
  const step = useScrollStep();
  // A click holds until the visitor scrolls on to another step.
  const [choice, setChoice] = useState<{ i: number; step: number | null }>();
  const picked = choice && choice.step === step ? choice.i : step;
  const active =
    picked ?? (v.reduce ? 0 : Math.floor(v.sec / 4) % situations.length);
  const [, verdict, why, tone] = situations[active];
  return (
    <div
      {...v.stage}
      className="mt-6 grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.2fr]"
    >
      <div
        className="flex flex-col"
        role="group"
        aria-label="Choose a situation"
      >
        {situations.map(([label], i) => (
          <button
            key={label}
            className="tab relative min-h-14 cursor-pointer border-t border-ink-200 py-3.5 text-left text-[18px] leading-[1.35] font-medium tracking-[-0.015em] text-ink-600 hover:text-ink aria-pressed:text-ink"
            type="button"
            onClick={() => setChoice({ i, step })}
            aria-pressed={i === active}
          >
            <span
              aria-hidden="true"
              className="link-fill-x absolute inset-x-0 -top-px h-0.5 bg-signal"
              data-full={i === active}
            />
            {label}
          </button>
        ))}
      </div>
      <div className="flex min-h-80 flex-col gap-5 rounded-lg bg-tint p-6 sm:p-10">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[15px] text-ink-600">{speaker}</span>
          <PauseButton
            paused={v.paused}
            onToggle={v.toggle}
            className="-my-2 -mr-2 border-transparent text-ink-600 hover:bg-white hover:text-ink"
          />
        </div>
        <div key={why} className="in flex flex-col gap-4">
          <span
            className="text-[length:clamp(40px,4.6vw,66px)] leading-none font-medium tracking-[-0.05em]"
            style={{ color: COLOR[tone] }}
          >
            {verdict}
          </span>
          <p className="max-w-110 text-[19px] leading-[1.5]">{why}</p>
        </div>
        <span className="mt-auto text-[14px] text-ink-600">
          {note}
        </span>
      </div>
    </div>
  );
}
