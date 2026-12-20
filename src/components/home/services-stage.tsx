"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Polder } from "@/components/ui/polder";
import { DemoNote, PauseButton } from "@/components/ui/stage";
import { cn } from "@/lib/cn";
import { useServices } from "./logic";

type Row = [text: string, status: string, tone: string];
const OK = "text-success";
const WARN = "text-warning";
const ASK = "text-signal";
const NO = "text-danger";

const AGENTS: Row[] = [
  ["Signed contract requested from client 0412", "sent after approval", OK],
  ["Invoice 2026-1184 matched to the order", "done", OK],
  ["Onboarding file 0388 is missing an ID copy", "reminder drafted", WARN],
  ["Waiting for your approval", "1 open", ASK],
];
const RULES: Row[] = [
  ["Customer names in public chatbots", "not allowed", NO],
  ["Drafting emails in the private workspace", "allowed", OK],
  ["Summarising a contract with client data", "private workspace only", WARN],
  ["New AI tool a colleague wants to try", "ask first, 1-day answer", ASK],
];
const WEB: Row[] = [
  ["Homepage on a phone", "loads in 1.8 seconds", OK],
  ["Search: bookkeeper for freelancers", "position 3", OK],
  ["AI assistant asked for a bookkeeper nearby", "your firm named", OK],
  ["Contact form on the prices page", "fixed, was sending nothing", WARN],
];

function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul className="seq flex flex-col">
      {rows.map(([text, status, tone]) => (
        <li
          key={text}
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-ink-100 py-4 first:border-t-0"
        >
          <span className="text-[16px] font-medium">{text}</span>
          <span className={cn("text-[14px] font-medium", tone)}>{status}</span>
        </li>
      ))}
    </ul>
  );
}

function Total({ value, children }: { value: number; children: string }) {
  return (
    <p className="mt-auto flex items-baseline gap-3 border-t border-ink-100 pt-5">
      <span className="text-[40px] leading-none font-medium tracking-[-0.04em]">
        {value}
      </span>
      <span className="text-[15px] text-ink-600">{children}</span>
    </p>
  );
}

export function ServicesStage() {
  const v = useServices();
  return (
    <div
      {...v.stage}
      className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16"
    >
      <div className="flex flex-col" role="group" aria-label="Choose a service">
        {v.svcs.map((s) => (
          <div
            key={s.label}
            className="relative flex flex-1 flex-col items-start justify-center gap-2 border-t border-ink-200 py-7"
          >
            <span
              aria-hidden="true"
              className="link-fill-x absolute inset-x-0 -top-px h-0.5 bg-signal"
              data-full={s.pressed}
            />
            <button
              type="button"
              onClick={s.pick}
              aria-pressed={s.pressed}
              className="tab text-left text-[28px] leading-[1.15] font-medium tracking-[-0.03em] text-ink-500 after:absolute after:inset-0 hover:text-ink aria-pressed:text-ink"
            >
              {s.title}
            </button>
            <p className="max-w-110 text-[16px] leading-[1.5] text-ink-600">
              {s.blurb}
            </p>
            <Link
              href={s.href}
              className="relative inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-signal"
            >
              {s.label}
              <ArrowRight aria-hidden size={16} />
            </Link>
          </div>
        ))}
      </div>

      <div className="relative isolate flex items-center overflow-clip rounded-lg bg-tint p-4 sm:p-10 lg:min-h-150">
        <Polder className="inset-0 -z-10" land={150} millAt={0.4} />
        <div className="window flex min-h-105 w-full flex-col gap-4 rounded-lg p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4">
            <span className="text-[15px] font-semibold">{v.windowTitle}</span>
            <span className="flex items-center gap-3">
              <DemoNote />
              <PauseButton
                paused={v.paused}
                onToggle={v.toggle}
                className="border-transparent text-ink-600 hover:bg-ink-50 hover:text-ink"
              />
            </span>
          </div>
          {v.isAgents && (
            <>
              <Rows rows={AGENTS} />
              <Total value={v.handled}>
                routine tasks handled today, 0 sent without a person
              </Total>
            </>
          )}
          {v.isWorkspace && (
            <>
              <div className="seq flex flex-col gap-3 text-[16px] leading-[1.45]">
                <p className="max-w-[85%] self-end rounded-md bg-ink px-4 py-3 text-white">
                  What is our notice period for supplier contracts?
                </p>
                <p className="max-w-[90%] self-start rounded-md bg-ink-50 px-4 py-3">
                  Three months, in writing.
                  <span className="mt-1 block text-[14px] text-ink-600">
                    Source: Supplier handbook, clause 8.2
                  </span>
                </p>
                <p className="max-w-[90%] self-start rounded-md bg-warning-soft px-4 py-3 text-warning">
                  An older version says two months. Ask Marit which one holds?
                </p>
              </div>
              <Total value={0}>
                files sent outside your Microsoft tenant to answer it
              </Total>
            </>
          )}
          {v.isWeb && (
            <>
              <Rows rows={WEB} />
              <Total value={v.enquiries}>
                enquiries through the website this month
              </Total>
            </>
          )}
          {v.isGov && (
            <>
              <Rows rows={RULES} />
              <Total value={1}>
                page of rules your whole team has read and signed
              </Total>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
