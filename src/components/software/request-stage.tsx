"use client";

import { Check, Hand, X } from "lucide-react";
import { useState } from "react";
import { Window } from "@/components/ui/window";
import { cn } from "@/lib/cn";
import { DIM, useStage } from "@/lib/use-stage";

type Step = [label: string, detail: string, state?: "ask" | "stop"];
const CALLS: {
  tab: string;
  ask: string;
  tool: string;
  steps: [Step, Step, Step, Step];
  answer: string;
  log: string;
}[] = [
  {
    tab: "Read something",
    ask: "Which invoices from Veldkamp are overdue?",
    tool: "invoices.list",
    steps: [
      ["Sign in", "Femke, through your own login"],
      ["Check the scope", "invoices:read, granted"],
      ["Run the call", "Same rights as Femke in the app"],
      ["Write the log", "Who, what, when"],
    ],
    answer: "Two invoices, together €3,120. The oldest is 12 days late.",
    log: "200 invoices.list",
  },
  {
    tab: "Change something",
    ask: "Send Veldkamp a payment reminder.",
    tool: "reminders.send",
    steps: [
      ["Sign in", "Femke, through your own login"],
      ["Check the scope", "reminders:write, granted"],
      ["Ask the user", "Femke sees the text and confirms", "ask"],
      ["Write the log", "Confirmed by Femke"],
    ],
    answer: "Reminder sent, after Femke confirmed it.",
    log: "200 reminders.send confirmed",
  },
  {
    tab: "Overstep",
    ask: "Delete all customers without invoices.",
    tool: "customers.delete",
    steps: [
      ["Sign in", "Femke, through your own login"],
      ["Check the scope", "customers:delete, never granted", "stop"],
      ["Run the call", "Not reached"],
      ["Write the log", "The refusal is logged too"],
    ],
    answer: "Refused. This action is not open to assistants.",
    log: "403 customers.delete refused",
  },
];
const CYCLE = 9; // four checks, the answer, then time to read it

const TONE = {
  ok: "border-ink-200 text-success",
  ask: "border-warning text-warning",
  stop: "border-danger text-danger",
};
const ICON: Record<keyof typeof TONE, typeof Check> = { ok: Check, ask: Hand, stop: X };

/** One call from a customer's assistant, followed through the checks in your product. */
export function RequestStage() {
  const v = useStage();
  const [pick, setPick] = useState<{ i: number; from: number }>();
  const active = pick?.i ?? Math.floor(v.sec / CYCLE) % CALLS.length;
  const step = v.reduce ? CYCLE : (v.sec - (pick?.from ?? 0)) % CYCLE;
  const call = CALLS[active];
  const stopAt = call.steps.findIndex((s) => s[2] === "stop");
  const answered = step >= 5;
  return (
    <Window
      v={v}
      title={
        <span
          className="-ml-2 flex flex-wrap gap-1"
          role="group"
          aria-label="Choose what the assistant tries"
        >
          {CALLS.map((c, i) => (
            <button
              key={c.tab}
              type="button"
              onClick={() => setPick({ i, from: v.sec })}
              aria-pressed={i === active}
              className="tab min-h-11 rounded-md px-3.5 text-[15px] font-semibold text-ink-600 hover:text-ink aria-pressed:bg-sky aria-pressed:text-ink"
            >
              {c.tab}
            </button>
          ))}
        </span>
      }
    >
      <div className="grid gap-6 graph:grid-cols-[1fr_1.15fr_1fr] graph:gap-8">
        <div className="flex flex-col gap-4">
          <p className="text-[15px] font-semibold">
            Your customer’s AI assistant
          </p>
          <p
            key={call.ask}
            className="in max-w-100 self-end rounded-lg bg-ink px-5 py-4 text-[17px] leading-[1.4] text-white"
          >
            {call.ask}
          </p>
          <p
            className="tab flex min-h-28 max-w-100 items-center rounded-lg bg-ink-50 px-5 py-4 text-[17px] leading-[1.4]"
          >
            {answered ? (
              <span className="in">{call.answer}</span>
            ) : (
              <span className="text-ink-600">Asking your product</span>
            )}
          </p>
        </div>

        <div className="rounded-lg bg-sky p-4 sm:p-6">
          <p className="flex flex-wrap items-baseline justify-between gap-x-4 pb-4">
            <span className="text-[15px] font-semibold">Your MCP server</span>
            <span className="font-mono text-[14px] text-ink-700">
              {call.tool}
            </span>
          </p>
          <ol className="flex flex-col gap-3">
            {call.steps.map(([label, detail, mark], i) => {
              const state = mark ?? "ok";
              const skipped = stopAt >= 0 && i === stopAt + 1;
              const on = step > i && !skipped;
              const Icon = ICON[state];
              return (
                <li
                  key={label}
                  className="fade grid min-h-16 grid-cols-[32px_1fr] items-center gap-3 rounded-md bg-white px-4 py-2.5"
                  data-on={on}
                  style={{ opacity: on ? 1 : DIM.light }}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex size-8 items-center justify-center rounded-md border",
                      on ? TONE[state] : "border-ink-100 text-ink-400",
                    )}
                  >
                    {on && <Icon size={16} />}
                  </span>
                  <span className="text-[16px] leading-[1.35] font-medium">
                    {label}
                    <span className="block text-[14px] font-normal text-ink-600">
                      {detail}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="dark flex flex-col gap-3 rounded-lg bg-ink p-5 text-on-dark sm:p-6">
          <p className="text-[15px] font-semibold">Audit log</p>
          <p className="text-[14px] leading-[1.5] text-on-dark-muted">
            What your customer’s security team can read back.
          </p>
          <ul className="mt-2 flex flex-col font-mono text-[13px] leading-[1.5]">
            {CALLS.map((c, i) => {
              const now = i === active;
              const waiting = now && step < 4;
              const tone = c.log.startsWith("403")
                ? "text-danger-dark"
                : "text-success-dark";
              return (
                <li
                  key={c.log}
                  className="tab border-t border-white/16 py-3"
                  style={{ opacity: waiting ? DIM.dark : 1 }}
                >
                  <span className="block text-on-dark-muted">
                    09:1{4 + i} femke@example.com
                  </span>
                  <span className={waiting ? "text-on-dark-muted" : tone}>
                    {waiting ? "waiting for the result" : c.log}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <p className="mt-5 text-[14px] text-ink-600">
        Three example calls in a fictional invoicing product. Which actions you
        open, and to whom, is your decision.
      </p>
    </Window>
  );
}
