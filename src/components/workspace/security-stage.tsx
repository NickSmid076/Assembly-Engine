"use client";

import { Window } from "@/components/ui/window";
import { cn } from "@/lib/cn";
import { useSecurity } from "./logic";

const TONE = {
  ok: "text-success",
  fix: "text-warning",
  wait: "text-ink-600",
};

export function SecurityStage() {
  const v = useSecurity();
  return (
    <Window v={v} title="Baseline check, tenant of a 14-person firm">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[1.6fr_1fr]">
        <ul className="flex flex-col">
          {v.checks.map((c) => (
            <li
              key={c.name}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-ink-100 py-4 first:border-t-0"
            >
              <span className="text-[17px] font-medium">{c.name}</span>
              <span
                key={c.state}
                className={cn("in text-[15px] font-medium", TONE[c.tone])}
              >
                {c.state}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col justify-between gap-6 rounded-lg bg-ink-50 p-6">
          <div className="flex flex-col gap-1">
            <span className="text-[15px] text-ink-600">Settings in order</span>
            <span className="text-[length:clamp(56px,6vw,84px)] leading-none font-medium tracking-[-0.05em] tabular-nums">
              {v.inOrder}
              <span className="text-ink-500"> / 6</span>
            </span>
          </div>
          <p className="text-[16px] leading-[1.5] text-ink-700">{v.summary}</p>
        </div>
      </div>
      <p className="mt-5 text-[14px] text-ink-600">
        An example check on a fictional firm. Yours runs with read-only access
        that you grant and can withdraw.
      </p>
    </Window>
  );
}
