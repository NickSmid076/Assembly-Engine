"use client";

import { Window } from "@/components/ui/window";
import { DIM, L, useStage } from "@/lib/use-stage";

export type Tool = [
  tool: string,
  use: string,
  data: string,
  decision: string,
  tone: "good" | "check" | "stop",
];
const COLOR = { good: L.green, check: L.amber, stop: L.red };

const row =
  "grid grid-cols-[1fr_auto] gap-x-6 gap-y-0.5 lg:grid-cols-[1.4fr_1.1fr_1.1fr_1fr]";

/** An AI register that fills row by row while each tool gets a decision. */
export function RegisterStage({
  title,
  dataLabel = "Client data",
  tools,
  found,
  note,
}: {
  title: string;
  dataLabel?: string;
  tools: Tool[];
  found: string;
  note: string;
}) {
  const v = useStage();
  const n = tools.length;
  const phase = v.reduce ? n + 3 : v.sec % (n + 4);
  const reg = tools.map(([tool, use, data, decision, tone], i) => {
    const seen = phase >= i;
    const done = phase > i;
    return {
      tool,
      use,
      data,
      op: seen ? 1 : DIM.light,
      decision: done ? decision : seen ? "reviewing" : "not yet seen",
      color: done ? COLOR[tone] : L.muted,
    };
  });
  return (
    <Window v={v} title={title}>
      <div className={`${row} pb-3 text-[14px] text-ink-600 max-lg:hidden`}>
        <span>Tool</span>
        <span>Used for</span>
        <span>{dataLabel}</span>
        <span>Decision</span>
      </div>
      {reg.map((r) => (
        <div
          key={r.tool}
          className={`fade ${row} items-baseline border-t border-ink-100 py-3.5`}
          data-on={r.op === 1}
          style={{ opacity: r.op }}
        >
          <span className="text-[17px] font-semibold tracking-[-0.01em]">
            {r.tool}
          </span>
          <span className="text-[15px] text-ink-600 max-lg:row-start-2">
            {r.use}
          </span>
          <span className="text-[15px] text-ink-600 max-lg:col-start-1 max-lg:row-start-3">
            {r.data}
          </span>
          <span
            className="text-[15px] font-semibold max-lg:col-start-2 max-lg:row-start-1 max-lg:text-right"
            style={{ color: r.color }}
          >
            {r.decision}
          </span>
        </div>
      ))}
      <div className="flex flex-wrap items-baseline gap-x-12 gap-y-3 border-t border-ink-100 pt-6">
        {(
          [
            [Math.min(n, phase + 1), found],
            [Math.min(n, phase), "decided"],
          ] as const
        ).map(([n, label]) => (
          <span key={label} className="flex items-baseline gap-3">
            <span className="text-[40px] leading-none font-medium tracking-[-0.04em] tabular-nums">
              {n}
            </span>
            <span className="text-[15px] text-ink-600">{label}</span>
          </span>
        ))}
      </div>
      <p className="mt-5 text-[14px] text-ink-600">
        {note}
      </p>
    </Window>
  );
}
