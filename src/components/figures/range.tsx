"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { Fig } from "./fig";
import { Slider } from "./slider";

/** 17% to 33% of answers, turned into a number the reader can picture. */
export function ErrorRange() {
  const [n, setN] = useState(30);
  const low = Math.round(n * 0.17);
  const high = Math.round(n * 0.33);
  return (
    <Fig
      title="How many wrong answers would you get?"
      caption="Even paid, specialist tools that look up sources first gave false or misleading answers 17% to 33% of the time."
      source="Range: Magesh et al. (2025), US legal research tools, tested in 2024. The question counter is our own arithmetic, for illustration."
    >
      <Slider
        label="Questions asked"
        value={n}
        min={6}
        max={60}
        onChange={setN}
      />
      <div
        aria-hidden="true"
        className="grid grid-cols-10 gap-1.5 sm:grid-cols-20"
      >
        {Array.from({ length: 60 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "aspect-square transition-colors duration-300",
              i >= n
                ? "bg-white/40"
                : i < low
                  ? "bg-warning"
                  : i < high
                    ? "bg-warning-dark"
                    : "bg-ink",
            )}
          />
        ))}
      </div>
      <p className="text-[length:clamp(24px,2.8vw,36px)] leading-[1.15] font-medium tracking-[-0.04em]">
        Expect{" "}
        <span className="text-warning">
          {low} to {high}
        </span>{" "}
        answers with something wrong in them.
      </p>
    </Fig>
  );
}
