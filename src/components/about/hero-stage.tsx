"use client";

import { Edge } from "@/components/ui/edge";
import { Window } from "@/components/ui/window";
import { lit } from "@/lib/use-stage";
import { useHero } from "./logic";

export function HeroStage() {
  const v = useHero();
  return (
    <Window
      v={v}
      title="If Nick stops tomorrow"
      note="Example of a project setup"
    >
      <div className="flex flex-col gap-3 graph:relative graph:mx-auto graph:block graph:h-95 graph:w-275">
        <div className="hidden rounded-lg bg-tint graph:absolute graph:top-0 graph:left-130 graph:block graph:h-95 graph:w-145" />
        <svg
          className="absolute inset-0 hidden graph:block"
          aria-hidden="true"
          width="1100"
          height="380"
          viewBox="0 0 1100 380"
          fill="none"
        >
          {v.assets.map((t, i) => (
            <Edge
              key={t.name}
              className={v.ae[i]}
              d={`M260 190 C410 190 410 ${t.top + 27} 540 ${t.top + 27}`}
              dot={v.ad[i]}
              color="#147a4b"
            />
          ))}
        </svg>
        <span className="text-[15px] font-semibold graph:absolute graph:top-3 graph:left-140">
          Your tenant, your name on everything
        </span>
        <div className="flex flex-col gap-2 rounded-lg bg-ink-50 p-5 max-graph:order-first graph:absolute graph:top-30.5 graph:left-0 graph:min-h-34 graph:w-65">
          <span className="text-[14px] text-ink-600">Assembly Engine</span>
          <span className="text-[22px] leading-[1.2] font-medium tracking-[-0.03em]">
            Builds and hands over.
          </span>
          <span className="text-[15px] leading-[1.4] text-ink-600">
            Keeps nothing of yours.
          </span>
        </div>
        {v.assets.map((t) => (
          <div
            key={t.name}
            className="node flex items-center justify-between gap-3 rounded-md border-[1.5px] bg-white px-4 max-graph:py-3 graph:absolute graph:left-135 graph:h-13.5 graph:w-135"
            data-lit={lit(t.border)}
            style={{ top: t.top, borderColor: t.border }}
          >
            <span className="text-[16px] font-semibold">{t.name}</span>
            <span className="text-[14px]" style={{ color: t.tone }}>
              {t.state}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-6 flex min-h-8 flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-ink-100 pt-5">
        <span className="text-[15px] font-semibold text-signal">
          {v.assetFrom}
        </span>
        <span className="text-[18px] tracking-[-0.01em]">{v.assetText}</span>
      </p>
      <p className="mt-3 text-[14px] text-ink-600">
        How every project is set up, from the first starter.
      </p>
    </Window>
  );
}
