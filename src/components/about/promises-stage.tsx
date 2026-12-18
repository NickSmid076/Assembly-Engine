"use client";

import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { PauseButton } from "@/components/ui/stage";
import { cn } from "@/lib/cn";
import { usePromises } from "./logic";

export function PromisesStage() {
  const v = usePromises();
  return (
    <Container {...v.stage} className="flex flex-col gap-14 py-20">
      <div className="flex items-start justify-between gap-6">
        <h2 className="type-display">
          <Words>What you can hold me to.</Words>
        </h2>
        <PauseButton
          paused={v.paused}
          onToggle={v.toggle}
          className="border-transparent"
        />
      </div>
      <ol>
        {v.holds.map((p) => (
          <li
            key={p.title}
            className="relative grid gap-x-16 gap-y-2 border-t border-white/16 py-6 md:grid-cols-[1fr_1.3fr] md:items-baseline"
          >
            <span
              aria-hidden="true"
              className="link-fill-x absolute inset-x-0 -top-px h-0.5 bg-signal-dark"
              data-full={p.on}
            />
            <h3
              className={cn(
                "text-[length:clamp(26px,2.9vw,40px)] leading-[1.12] font-medium tracking-[-0.04em] transition-colors duration-300",
                !p.on && "text-on-dark-muted",
              )}
            >
              {p.title}
            </h3>
            <p className="max-w-150 text-[18px] leading-[1.5] text-on-dark-muted">
              {p.body}
            </p>
          </li>
        ))}
      </ol>
    </Container>
  );
}
