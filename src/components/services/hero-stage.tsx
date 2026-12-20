"use client";

import { Edge } from "@/components/ui/edge";
import { Window } from "@/components/ui/window";
import { lit } from "@/lib/use-stage";
import { useHero } from "./logic";

const OUT = [
  "M600 170 C680 170 680 38 760 38",
  "M600 170 C680 170 680 126 760 126",
  "M600 170 C680 170 680 214 760 214",
  "M600 170 C680 170 680 302 760 302",
];

export function HeroStage() {
  const v = useHero();
  return (
    <Window v={v} title="What came in this morning">
      <div className="flex flex-col gap-3 graph:relative graph:mx-auto graph:block graph:h-85 graph:w-275">
        <svg
          className="absolute inset-0 hidden graph:block"
          aria-hidden="true"
          width="1100"
          height="340"
          viewBox="0 0 1100 340"
          fill="none"
        >
          <Edge
            className={v.ein}
            d="M300 170 L470 170"
            dot={v.din}
            color="#2e5bff"
          />
          {OUT.map((d, i) => (
            <Edge
              key={d}
              className={v.eo[i]}
              d={d}
              dot={v.dots[i]}
              color="#147a4b"
            />
          ))}
        </svg>
        <div className="flex flex-col gap-2.5 rounded-lg bg-ink-50 p-5 graph:absolute graph:top-24 graph:left-0 graph:min-h-37 graph:w-75">
          <span className="text-[14px] text-ink-600">Heard at the office</span>
          <p className="text-[19px] leading-[1.35] font-medium tracking-[-0.015em]">
            {v.itemText}
          </p>
        </div>
        <div className="flex flex-col justify-between rounded-lg bg-signal p-4 text-white graph:absolute graph:top-28.75 graph:left-117.5 graph:h-27.5 graph:w-32.5">
          <span className="text-[14px]">Fits best</span>
          <span className="text-[20px] leading-[1.1] font-medium tracking-[-0.02em]">
            Which service?
          </span>
        </div>
        {v.tiles.map((t) => (
          <div
            key={t.label}
            className="node flex flex-col justify-center gap-0.5 rounded-lg border-[1.5px] bg-white px-5 max-graph:py-3 graph:absolute graph:left-190 graph:h-19 graph:w-85"
            data-lit={lit(t.border)}
            style={{ top: t.top, borderColor: t.border }}
          >
            <span className="text-[16px] font-semibold tracking-[-0.01em]">
              {t.label}
            </span>
            <span
              className="fade text-[15px] leading-[1.35]"
              style={{ color: t.subColor }}
            >
              {t.sub}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[14px] text-ink-600">
        Eight everyday situations, each matched to the service that deals with it.
        The outcomes are examples.
      </p>
    </Window>
  );
}
