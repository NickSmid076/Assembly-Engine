"use client";

import { useState } from "react";
import { useScrollStep } from "@/components/ui/pin";
import { Window } from "@/components/ui/window";
import { cn } from "@/lib/cn";
import { useStage } from "@/lib/use-stage";

const LEASE = [
  {
    ref: "Clause 1.1",
    text: "The landlord is De Linden Vastgoed BV. The tenant is Studio Merel BV.",
    label: "Parties",
    value: "De Linden Vastgoed BV, Studio Merel BV",
  },
  {
    ref: "Clause 3.1",
    text: "This lease runs for five years, starting on 1 February 2027.",
    label: "Term",
    value: "5 years, until 31 January 2032",
  },
  {
    ref: "Clause 4.2",
    text: "Either party may end this lease with twelve months’ notice, in writing.",
    label: "Notice",
    value: "12 months, in writing",
  },
  {
    ref: "Clause 5.1",
    text: "The rent is €4,250 a month, excluding VAT.",
    label: "Rent",
    value: "€4,250 a month, excluding VAT",
  },
  {
    ref: "Annex B",
    text: "For both parties, a notice period of six months applies.",
    label: "Notice, second mention",
    value: "6 months. Conflicts with clause 4.2",
    flag: true,
  },
];

/** A contract beside what was read from it. Every finding lights up the clause it came from. */
export function SourceStage() {
  const v = useStage();
  const step = useScrollStep();
  // A click holds until the visitor scrolls on to another step.
  const [choice, setChoice] = useState<{ i: number; step: number | null }>();
  const picked = choice && choice.step === step ? choice.i : step;
  const last = LEASE.length - 1;
  const active =
    picked ?? (v.reduce ? last : Math.floor(v.sec / 3) % LEASE.length);
  return (
    <Window v={v} title="Lease agreement, draft 3" className="mt-2">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <div className="rounded-lg bg-sky p-4">
          <div className="flex h-full flex-col justify-between gap-1 rounded-sm bg-white p-3 shadow-card sm:p-4">
            {LEASE.map((c, i) => (
              <p
                key={c.ref}
                className={cn(
                  "tab relative rounded-sm px-3 py-2 text-[15px] leading-[1.5]",
                  i === active && (c.flag ? "bg-warning-soft" : "bg-tint"),
                )}
              >
                <span
                  className={cn(
                    "mr-2 text-[13px] font-semibold",
                    i !== active
                      ? "text-ink-600"
                      : c.flag
                        ? "text-warning"
                        : "text-signal",
                  )}
                >
                  {c.ref}
                </span>{" "}
                {c.text}
              </p>
            ))}
          </div>
        </div>
        <div
          className="flex flex-col"
          role="group"
          aria-label="Choose a finding to see its source"
        >
          {LEASE.map((c, i) => (
            <button
              key={c.ref}
              type="button"
              onClick={() => setChoice({ i, step })}
              aria-pressed={i === active}
              className="tab relative grid min-h-14 grid-cols-[1fr_auto] items-baseline gap-x-4 border-t border-ink-200 py-2.5 text-left"
            >
              <span
                aria-hidden="true"
                className="link-fill-x absolute inset-x-0 -top-px h-0.5 bg-signal"
                data-full={i === active}
              />
              <span className="text-[14px] text-ink-600">{c.label}</span>
              <span className="text-[14px] text-ink-600">{c.ref}</span>
              <span
                className={cn(
                  "relative col-span-2 w-fit text-[17px] font-medium tracking-[-0.01em]",
                  c.flag && "text-warning",
                )}
              >
                {/* Covered until the agent has read it. */}
                <span
                  aria-hidden="true"
                  className="cover absolute inset-y-0 -inset-x-0.5 rounded-sm bg-ink-100"
                  data-read={i <= active}
                />
                {c.value}
              </span>
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 text-[14px] text-ink-600">
        A made-up lease. The amber line is the one a lawyer is asked to decide.
      </p>
    </Window>
  );
}
