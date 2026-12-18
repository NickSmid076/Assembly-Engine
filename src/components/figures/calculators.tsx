"use client";

import { useState } from "react";
import { Fig } from "./fig";
import { Slider } from "./slider";

const big =
  "text-[length:clamp(44px,6vw,80px)] leading-none font-medium tracking-[-0.05em]";

/** What chasing costs in a season, with the reader's own numbers. */
export function ReminderHours() {
  const [clients, setClients] = useState(200);
  const [share, setShare] = useState(33);
  const [rounds, setRounds] = useState(2);
  const [minutes, setMinutes] = useState(10);
  const hours = Math.round((clients * share * rounds * minutes) / 6000);
  const days = Math.min(40, Math.round(hours / 8));
  return (
    <Fig
      title="What does chasing cost you in one season?"
      caption="Put in your own numbers. The count leaves out phone calls and rework."
      source="The starting values are made up. No survey we found measures these hours."
    >
      <div className="grid items-center gap-x-14 gap-y-8 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <Slider
            label="Clients with annual accounts"
            value={clients}
            min={20}
            max={600}
            step={10}
            onChange={setClients}
          />
          <Slider
            label="Need extra reminders"
            value={share}
            min={5}
            max={80}
            unit="%"
            onChange={setShare}
          />
          <Slider
            label="Extra reminders each"
            value={rounds}
            min={1}
            max={5}
            onChange={setRounds}
          />
          <Slider
            label="Minutes per reminder"
            value={minutes}
            min={3}
            max={30}
            onChange={setMinutes}
          />
        </div>
        <div className="flex flex-col gap-4" aria-live="polite">
          <p>
            <span className={`${big} block text-signal`}>{hours} hours</span>
            <span className="mt-3 block text-[18px] leading-[1.45] text-ink-700">
              of finding what is missing, writing and logging.{" "}
              {days > 0 &&
                `About ${days} working ${days === 1 ? "day" : "days"}${days === 40 ? " or more" : ""}.`}
            </span>
          </p>
          <span aria-hidden="true" className="flex flex-wrap gap-1.5">
            {Array.from({ length: days }, (_, i) => (
              <span key={i} className="in size-6 bg-signal" />
            ))}
          </span>
        </div>
      </div>
    </Fig>
  );
}

/** The same job, faster: who keeps the gain under an hourly rate and a fixed fee. */
export function WhoKeepsTheGain() {
  const [hours, setHours] = useState(7);
  const [fee, setFee] = useState(9);
  const perHour = Math.round((fee / hours) * 100);
  const rows = [
    { name: "Billed by the hour", pays: hours * 10, earns: 100 },
    { name: "Fixed fee", pays: fee * 10, earns: perHour },
  ];
  return (
    <Fig
      title="A ten-hour job gets faster. Who keeps the gain?"
      caption="When work gets faster, the pricing model decides who benefits."
      source="Our own example with made-up numbers. 100 is the old situation: ten hours, billed by the hour."
    >
      <div className="grid gap-x-12 gap-y-3 sm:grid-cols-2">
        <Slider
          label="Hours it takes now"
          value={hours}
          min={4}
          max={10}
          onChange={setHours}
        />
        <Slider
          label="Fixed fee, in hours’ worth"
          value={fee}
          min={4}
          max={10}
          onChange={setFee}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {rows.map((r) => (
          <div
            key={r.name}
            className="flex flex-col gap-5 rounded-md bg-white p-5 sm:p-6"
          >
            <span className="text-[19px] font-semibold tracking-[-0.015em]">
              {r.name}
            </span>
            {(
              [
                ["The client pays", r.pays, "bg-ink"],
                ["You earn per hour", r.earns, "bg-signal"],
              ] as const
            ).map(([label, value, cls]) => (
              <span key={label} className="flex flex-col gap-1.5">
                <span className="flex items-baseline justify-between text-[16px] text-ink-700">
                  {label}
                  <span className="text-[26px] font-medium tracking-[-0.03em] text-ink">
                    {value}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="relative block h-3 overflow-hidden bg-ink-100"
                >
                  <span
                    className={`absolute inset-0 origin-left transition-transform duration-300 ${cls}`}
                    style={{ transform: `scaleX(${Math.min(1, value / 250)})` }}
                  />
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </Fig>
  );
}
