"use client";

import { Edge } from "@/components/ui/edge";
import { PauseButton } from "@/components/ui/stage";
import { lit } from "@/lib/use-stage";
import { useLeaveOut } from "./logic";

const ITEMS = ["Client files", "Passwords", "ID documents"];

export function LeaveOutStage() {
  const v = useLeaveOut();
  return (
    <div
      {...v.stage}
      className="flex flex-col gap-4 rounded-lg bg-tint p-5 graph:px-5 graph:pt-14 graph:pb-4"
    >
      <div className="flex flex-col gap-3 graph:relative graph:mx-auto graph:block graph:h-62.5 graph:w-130">
        <svg
          className="absolute inset-0 hidden graph:block"
          aria-hidden="true"
          width="520"
          height="250"
          viewBox="0 0 520 250"
          fill="none"
        >
          {ITEMS.map((item, i) => (
            <Edge
              key={item}
              className={v.be[i]}
              d={`M180 ${32 + 90 * i} L318 ${32 + 90 * i}`}
              dot={v.bd[i]}
              color="#c2362f"
              dur={1.4}
            />
          ))}
          <path
            d="M328 0 L328 250"
            stroke="#0b1b33"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
        {ITEMS.map((item, i) => (
          <div
            key={item}
            className="node flex flex-col justify-center rounded-md border-[1.5px] bg-white px-4 max-graph:py-3 graph:absolute graph:left-0 graph:h-16 graph:w-45"
            data-lit={lit(v.bb[i])}
            style={{ borderColor: v.bb[i], top: 90 * i }}
          >
            <span className="text-[16px] font-semibold">{item}</span>
            <span className="text-[14px] text-danger">{v.bs[i]}</span>
          </div>
        ))}
        <div className="flex flex-col justify-center gap-1.5 rounded-lg bg-ink p-4 text-on-dark graph:absolute graph:top-13 graph:left-87 graph:h-37 graph:w-43">
          <span className="text-[14px] text-on-dark-muted">This form</span>
          <span className="text-[17px] leading-[1.35] font-medium">
            Your name, your email, your question.
          </span>
        </div>
      </div>
      <PauseButton
        paused={v.paused}
        onToggle={v.toggle}
        className="self-end border-transparent text-ink-600 hover:bg-white hover:text-ink"
      />
    </div>
  );
}
