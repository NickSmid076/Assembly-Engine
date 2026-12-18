"use client";

import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { PauseButton } from "@/components/ui/stage";
import { useAnatomy } from "./logic";

export function AnatomyStage() {
  const v = useAnatomy();
  return (
    <Container {...v.stage} className="flex flex-col gap-12 py-20">
      <div className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-5">
          <h2 className="type-display max-w-220">
            <Words>One task, from first email to done.</Words>
          </h2>
          <p className="max-w-160 text-[18px] leading-[1.55] text-on-dark-muted">
            Six steps, the same every time. Click one to see what happens and
            what the agent does when something is off.
          </p>
        </div>
        <PauseButton
          paused={v.paused}
          onToggle={v.toggle}
          className="border-transparent"
        />
      </div>
      <div
        className="grid grid-cols-2 gap-x-3 sm:grid-cols-3 lg:grid-cols-6"
        role="group"
        aria-label="Choose a step"
      >
        {v.ansteps.map((s) => (
          <button
            key={s.label}
            className="tab relative min-h-16 cursor-pointer border-t border-white/20 pt-4 text-left text-[22px] font-medium tracking-[-0.025em] text-on-dark-muted hover:text-on-dark aria-pressed:text-on-dark"
            type="button"
            onClick={s.pick}
            aria-pressed={s.pressed}
          >
            <span
              aria-hidden="true"
              className="link-fill-x absolute inset-x-0 -top-px h-0.5 bg-signal-dark"
              data-full={s.full}
            />
            {s.label}
          </button>
        ))}
      </div>
      <div
        key={v.anWhat}
        className="grid gap-x-16 gap-y-8 lg:grid-cols-[1.35fr_1fr]"
      >
        <p className="in min-h-28 text-[length:clamp(26px,2.9vw,40px)] leading-[1.15] font-medium tracking-[-0.035em]">
          {v.anWhat}
        </p>
        <dl className="in flex min-h-36 flex-col gap-5 text-[17px] leading-[1.45]">
          <div>
            <dt className="text-[15px] text-on-dark-muted">Where</dt>
            <dd className="font-medium">{v.anWhere}</dd>
          </div>
          <div>
            <dt className="text-[15px] text-warning-dark">
              If something is off
            </dt>
            <dd className="font-medium">{v.anOff}</dd>
          </div>
        </dl>
      </div>
    </Container>
  );
}
