"use client";

import { Window } from "@/components/ui/window";
import { lit } from "@/lib/use-stage";
import { useDocuments } from "./logic";

/** Line widths of the drawn document, in percent. 0 leaves a blank line. */
const LINES = [100, 90, 100, 70, 0, 100, 85, 100, 60, 0, 100, 95, 75, 100, 50];

export function DocumentsStage() {
  const v = useDocuments();
  return (
    <Window
      v={v}
      className="mt-2"
      title={
        <span
          className="-ml-2 flex flex-wrap gap-1"
          role="group"
          aria-label="Choose a document type"
        >
          {v.diTabs.map((t) => (
            <button
              key={t.label}
              className="tab min-h-11 cursor-pointer rounded-md px-3.5 text-[15px] font-semibold text-ink-600 hover:text-ink aria-pressed:bg-sky aria-pressed:text-ink"
              type="button"
              onClick={t.pick}
              aria-pressed={t.pressed}
            >
              {t.label}
            </button>
          ))}
        </span>
      }
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex justify-center self-stretch rounded-lg bg-sky p-6">
          <div
            className="relative flex h-80 w-62 flex-col gap-2.75 overflow-hidden rounded-sm bg-white px-6 py-7 shadow-card"
            aria-hidden="true"
          >
            <span className="h-2 w-[55%] flex-none bg-ink" />
            {LINES.map((w, i) => (
              <span
                key={i}
                className="h-1.25 flex-none bg-ink-200"
                style={{ width: `${w}%` }}
              />
            ))}
            <span className="scan-lg absolute inset-x-0 top-7.5 h-5.5 border-t-2 border-t-signal bg-signal/20" />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <span className="pb-1 text-[24px] font-medium tracking-[-0.03em]">
            {v.diTitle}
          </span>
          {v.diRows.map((r) => (
            <div
              key={r.label}
              className="node flex flex-wrap items-baseline justify-between gap-x-3 rounded-md border-[1.5px] px-4 py-2.5 graph:py-2"
              data-on={r.op === 1}
              data-lit={lit(r.border)}
              style={{ borderColor: r.border, opacity: r.op }}
            >
              <span className="text-[15px] text-ink-600">{r.label}</span>
              <span
                className="text-[16px] font-semibold"
                style={{ color: r.color }}
              >
                {r.value}
              </span>
            </div>
          ))}
          <p
            className="node pt-2 text-[16px]"
            data-on={v.diFiledOp === 1}
            style={{ opacity: v.diFiledOp }}
          >
            <span className="text-ink-600">Filed in </span>
            <span className="font-semibold">{v.diFiled}</span>
          </p>
        </div>
      </div>
      <p className="mt-4 text-[14px] text-ink-600">
        Example documents with made-up contents. The amber row is the one a
        colleague is asked to check.
      </p>
    </Window>
  );
}
