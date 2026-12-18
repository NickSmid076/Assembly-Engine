"use client";

import { Edge } from "@/components/ui/edge";
import { Window } from "@/components/ui/window";
import { L, edgeLight, useStage } from "@/lib/use-stage";

type Source = {
  name: string;
  sub: string;
  /** Which of the three results it feeds. */
  out: 0 | 1 | 2;
  text: string;
};
type Result = [name: string, sub: string];

const IN_Y = [32, 116, 200, 284, 368];
const OUT_Y = [84, 200, 316];

const box =
  "node flex min-h-16 flex-col justify-center rounded-md border-[1.5px] bg-white px-4 max-graph:py-3 graph:absolute graph:w-60";

/** Five systems feed one agent, which hands three kinds of work back to the team. */
export function HubStage({
  title,
  sources,
  results,
}: {
  title: string;
  sources: [Source, Source, Source, Source, Source];
  results: [Result, Result, Result];
}) {
  const v = useStage();
  const active = Math.floor(v.sec / 2) % sources.length;
  const now = sources[active];
  return (
    <Window v={v} title={title}>
      <div className="flex flex-col gap-3 graph:relative graph:mx-auto graph:block graph:h-100 graph:w-275">
        <svg
          className="absolute inset-0 hidden graph:block"
          aria-hidden="true"
          width="1100"
          height="400"
          viewBox="0 0 1100 400"
          fill="none"
        >
          {IN_Y.map((y, i) => (
            <Edge
              key={y}
              className={edgeLight(i === active)}
              d={`M240 ${y} C345 ${y} 345 200 450 200`}
              dot={v.dot(i === active)}
              color="#2e5bff"
            />
          ))}
          {OUT_Y.map((y, i) => (
            <Edge
              key={y}
              className={edgeLight(i === now.out)}
              d={`M650 200 C755 200 755 ${y} 860 ${y}`}
              dot={v.dot(i === now.out)}
              color="#147a4b"
            />
          ))}
        </svg>
        {sources.map(({ name, sub }, i) => (
          <div
            key={name}
            className={`${box} graph:left-0`}
            data-lit={i === active}
            style={{
              borderColor: i === active ? L.blue : L.line,
              top: IN_Y[i] - 32,
            }}
          >
            <span className="text-[16px] font-semibold">{name}</span>
            <span className="text-[14px] text-ink-600">{sub}</span>
          </div>
        ))}
        <div className="flex flex-col justify-between gap-6 rounded-lg bg-signal p-5 text-white graph:absolute graph:top-32.5 graph:left-112.5 graph:h-35 graph:w-50">
          <span className="text-[14px]">Inside your tenant</span>
          <span className="text-[26px] leading-[1.1] font-medium tracking-[-0.035em]">
            Your agent
          </span>
        </div>
        {results.map(([name, sub], i) => (
          <div
            key={name}
            className={`${box} graph:left-215`}
            data-lit={i === now.out}
            style={{
              borderColor: i === now.out ? L.green : L.line,
              top: OUT_Y[i] - 32,
            }}
          >
            <span className="text-[16px] font-semibold">{name}</span>
            <span className="text-[14px] text-ink-600">{sub}</span>
          </div>
        ))}
      </div>
      <p className="mt-6 flex min-h-8 flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-ink-100 pt-5">
        <span className="text-[15px] font-semibold text-signal">
          Now: {now.name}
        </span>
        <span className="text-[18px] tracking-[-0.01em]">{now.text}</span>
      </p>
    </Window>
  );
}
