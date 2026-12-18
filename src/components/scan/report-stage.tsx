"use client";

import type { ReactNode } from "react";
import { Window } from "@/components/ui/window";
import { useReport } from "./logic";

const TASKS = [
  ["Chasing year-end documents", "about 6 hours a week"],
  ["Coding purchase invoices", "about 4 hours a week"],
  ["Answering questions from old files", "about 2 hours a week"],
];
const DATA = [
  ["Documents in SharePoint", "ready", "text-success"],
  ["Export from the client system", "needs a check", "text-warning"],
  ["Folder permissions", "needs work", "text-warning"],
  ["AI policy", "missing", "text-danger"],
];

function Part({
  title,
  op,
  children,
}: {
  title: string;
  op: number;
  children: ReactNode;
}) {
  return (
    <div
      className="fade flex flex-col gap-1.5 border-t border-ink-100 pt-4 text-[15px] leading-[1.5]"
      data-on={op === 1}
      style={{ opacity: op }}
    >
      <span className="text-[17px] font-semibold tracking-[-0.015em]">
        {title}
      </span>
      {children}
    </div>
  );
}

export function ReportStage() {
  const v = useReport();
  return (
    <Window v={v} title="Sample report, being written">
      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[1.35fr_1fr]">
        <div className="rounded-lg bg-sky p-3 sm:p-10 sm:pb-0">
          <div className="flex min-h-140 flex-col gap-4 rounded-sm bg-white p-5 shadow-card sm:rounded-b-none sm:p-8">
            <div className="flex flex-col gap-1">
              <span className="text-[26px] leading-tight font-medium tracking-[-0.035em]">
                AI and Data Readiness Scan
              </span>
              <span className="text-[14px] text-ink-600">
                Lindehof Administratie, 14 staff. A fictional firm.
              </span>
            </div>
            <Part title="Summary" op={v.r[0]}>
              <p>
                Two tasks are worth handing over now. A third needs tidier
                folders first.
              </p>
            </Part>
            <Part title="Tasks worth handing over" op={v.r[1]}>
              {TASKS.map(([task, hours]) => (
                <p key={task} className="flex justify-between gap-3">
                  <span className="text-ink-700">{task}</span>
                  <span className="text-right font-semibold">{hours}</span>
                </p>
              ))}
              <p className="text-[13px] text-ink-600">
                Estimates from the call, to be measured before any build.
              </p>
            </Part>
            <Part title="Is your data ready?" op={v.r[2]}>
              {DATA.map(([item, state, tone]) => (
                <p key={item} className="flex justify-between gap-3">
                  <span className="text-ink-700">{item}</span>
                  <span
                    className={`text-right font-semibold whitespace-nowrap ${tone}`}
                  >
                    {state}
                  </span>
                </p>
              ))}
            </Part>
            <Part title="Suggested first step" op={v.r[3]}>
              <p>
                Start with document chasing as a €500 starter. Measure the hours
                again four weeks after go-live.
              </p>
            </Part>
          </div>
        </div>
        <ol className="flex flex-col">
          {v.rparts.map((p) => (
            <li
              key={p.title}
              className="relative flex flex-1 flex-col justify-center gap-1.5 border-t border-ink-200 py-5"
            >
              <span
                aria-hidden="true"
                className="link-fill-x absolute inset-x-0 -top-px h-0.5 bg-signal"
                data-full={p.on}
              />
              <span className="text-[22px] leading-[1.2] font-medium tracking-[-0.03em]">
                {p.title}
              </span>
              <span className="text-[16px] leading-[1.5] text-ink-600">
                {p.body}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-5 text-[14px] text-ink-600">
        The full sample report is public. You do not need to leave an email
        address to read it.
      </p>
    </Window>
  );
}
