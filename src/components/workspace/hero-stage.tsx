"use client";

import { FileText } from "lucide-react";
import { Window } from "@/components/ui/window";
import { lit } from "@/lib/use-stage";
import { useHero } from "./logic";

export function HeroStage() {
  const v = useHero();
  return (
    <Window v={v} title="Private assistant, inside your tenant">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="flex min-h-100 flex-col gap-4">
          <div className="flex max-w-[92%] flex-col items-end gap-2 self-end">
            <span className="text-[14px] text-ink-600">
              Marit, assistant accountant
            </span>
            <p
              key={v.question}
              className="in rounded-lg bg-ink px-5 py-4 text-[19px] leading-[1.35] font-medium tracking-[-0.01em] text-white"
            >
              {v.question}
            </p>
          </div>
          <p
            key={v.chatStatus}
            className="in text-[15px] text-ink-600"
            aria-hidden="true"
          >
            {v.chatStatus}
          </p>
          {v.answer && (
            <div className="in flex max-w-[92%] flex-col gap-4 self-start rounded-lg bg-ink-50 p-5">
              <p className="text-[19px] leading-[1.45] tracking-[-0.01em]">
                {v.answer.text}
              </p>
              <span className="inline-flex items-center gap-2 self-start rounded-md bg-white px-3 py-2 text-[14px] font-medium shadow-hover">
                <FileText
                  aria-hidden
                  size={16}
                  className="flex-none text-signal"
                />
                {v.answer.source}
              </span>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2.5">
          <span className="pb-1 text-[15px] font-semibold">
            Files Marit is allowed to open
          </span>
          {v.docs.map((d) => (
            <div
              key={d.name}
              className="node flex min-h-15 items-center justify-between gap-3 rounded-md border-[1.5px] bg-white px-4 py-3"
              data-lit={lit(d.border)}
              style={{ borderColor: d.border }}
            >
              <span className="text-[16px] font-medium">{d.name}</span>
              <span
                className="text-[14px] whitespace-nowrap"
                style={{ color: d.tone }}
              >
                {d.state}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-5 text-[14px] text-ink-600">
        Three example questions. The assistant answers only from files the
        person asking may already open, and shows where each answer came from.
      </p>
    </Window>
  );
}
