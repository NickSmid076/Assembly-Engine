"use client";

import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { PauseButton } from "@/components/ui/stage";
import { cn } from "@/lib/cn";
import { useAfter } from "./logic";

export function AfterStage() {
  const v = useAfter();
  return (
    <Container {...v.stage} className="flex flex-col gap-20 py-24">
      <div className="flex items-start justify-between gap-6">
        <h2 className="type-display max-w-200">
          <Words>What happens after you press send.</Words>
        </h2>
        <PauseButton
          paused={v.paused}
          onToggle={v.toggle}
          className="border-transparent"
        />
      </div>
      <ol className="grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {v.after.map((n) => (
          <li
            key={n.title}
            className="relative flex flex-col gap-2 border-t border-white/20 pt-5 pr-6"
          >
            <span
              aria-hidden="true"
              className="link-fill-x absolute inset-x-0 -top-px h-0.5 bg-signal-dark"
              data-full={n.full}
            />
            <span className="text-[16px] text-on-dark-muted">{n.when}</span>
            <span
              className={cn(
                "text-[28px] leading-[1.12] font-medium tracking-[-0.035em] transition-colors duration-300",
                !n.on && "text-on-dark-muted",
              )}
            >
              {n.title}
            </span>
            <span className="text-[16px] leading-[1.5] text-on-dark-muted">
              {n.body}
            </span>
          </li>
        ))}
      </ol>
      <p className="max-w-165 text-[18px] leading-[1.5] text-on-dark-muted">
        No ticket number, no chatbot in between, no newsletter you did not ask
        for.
      </p>
    </Container>
  );
}
