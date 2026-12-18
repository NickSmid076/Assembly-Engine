"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Window } from "@/components/ui/window";
import { cn } from "@/lib/cn";
import { useStage } from "@/lib/use-stage";
import { FigCaption } from "./fig";

const NODES = [
  ["Client data comes late", "52% name chasing it as a cause of peaks"],
  ["A peak with too few people", "38% of firms have open vacancies"],
  ["Pressure and stress", "57% call it the main effect of the shortage"],
  ["Someone leaves", "Their work goes to the people who stay"],
];
// Clockwise on a two by two grid.
const PLACE = ["md:order-1", "md:order-2", "md:order-4", "md:order-3"];
const TURN = ["", "md:rotate-90", "md:rotate-180", "md:-rotate-90"];

/** A loop that keeps going until the reader breaks it at the start. */
export function PressureLoop() {
  const v = useStage();
  const [broken, setBroken] = useState(false);
  const at = broken || v.reduce ? -1 : Math.floor(v.sec / 2) % 4;
  return (
    <figure className="flex flex-col gap-4">
      <Window
        v={v}
        title="How work pressure feeds itself"
        note="Our reading, not one study"
      >
        <ol className="grid gap-3 md:grid-cols-2">
          {NODES.map(([t, d], i) => (
            <li
              key={t}
              className={cn(
                "node flex items-center justify-between gap-4 rounded-md border-[1.5px] p-5",
                PLACE[i],
                i === at
                  ? "border-danger bg-danger-soft"
                  : "border-ink-200 bg-white",
                broken && i === 0 && "border-success bg-success-soft",
              )}
              data-lit={i === at}
            >
              <span className="flex flex-col gap-1">
                <span className="text-[19px] leading-[1.2] font-semibold tracking-[-0.015em]">
                  {broken && i === 0 ? "Client data comes on time" : t}
                </span>
                <span className="text-[15px] leading-[1.45] text-ink-600">
                  {broken && i === 0
                    ? "One channel, a clear list, reminders that go out"
                    : d}
                </span>
              </span>
              <ArrowRight
                aria-hidden
                size={26}
                className={cn(
                  "flex-none transition-colors duration-300 max-md:rotate-90",
                  TURN[i],
                  i === at ? "text-danger" : "text-ink-300",
                )}
              />
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Button
            onClick={() => setBroken(!broken)}
            variant={broken ? "outline" : "primary"}
          >
            {broken ? "Start the loop again" : "Break the loop at the start"}
          </Button>
          <span className="text-[16px] text-ink-600" aria-live="polite">
            {broken
              ? "The peak gets lower for everyone who stays."
              : "Round and round it goes."}
          </span>
        </div>
      </Window>
      <FigCaption
        caption="Fixing intake and routine work relieves the peak that drives people out."
        source="Exact MKB Barometer 2026, Accountancy (vendor data). The connection between the steps is our own reading."
      />
    </figure>
  );
}
