"use client";

import { PriceRows } from "@/components/shared/price-rows";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { PauseButton } from "@/components/ui/stage";
import { STEPS, useSteps } from "./logic";

export function StepsStage() {
  const v = useSteps();
  return (
    <Container {...v.stage} className="flex flex-col gap-8 py-18">
      <div className="flex items-start justify-between gap-6">
        <h2 className="type-title max-w-180">
          <Words>Every service runs the same four steps.</Words>
        </h2>
        <PauseButton
          paused={v.paused}
          onToggle={v.toggle}
          className="border-transparent text-ink-600 hover:bg-ink-50 hover:text-ink"
        />
      </div>
      <PriceRows rows={STEPS} active={v.active} />
      <p className="text-[16px] text-ink-600">
        The €500 counts toward the full build if you continue within 60 days.
        You can stop after any step.
      </p>
    </Container>
  );
}
