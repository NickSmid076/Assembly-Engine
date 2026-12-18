"use client";

import { PriceRows } from "@/components/shared/price-rows";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { PauseButton } from "@/components/ui/stage";
import { AGENDA, useAgenda } from "./logic";

export function AgendaStage() {
  const v = useAgenda();
  return (
    <Container {...v.stage} className="flex flex-col gap-10 py-20">
      <div className="flex items-start justify-between gap-6">
        <h2 className="type-title">
          <Words>45 minutes, minute by minute.</Words>
        </h2>
        <PauseButton
          paused={v.paused}
          onToggle={v.toggle}
          className="border-transparent text-ink-600 hover:bg-ink-50 hover:text-ink"
        />
      </div>
      <PriceRows rows={AGENDA} active={v.active} />
    </Container>
  );
}
