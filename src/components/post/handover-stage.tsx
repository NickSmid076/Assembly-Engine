"use client";

import { Button } from "@/components/ui/button";
import { Edge } from "@/components/ui/edge";
import { Window } from "@/components/ui/window";
import { lit } from "@/lib/use-stage";
import { useHandover } from "./logic";

const box =
  "flex flex-col justify-center gap-1 rounded-lg px-5 py-4 graph:absolute";

export function HandoverStage() {
  const v = useHandover();
  return (
    <figure className="flex flex-col gap-4">
      <Window v={v} title="The handover point" note="Example">
        <div className="flex flex-col gap-3 graph:relative graph:mx-auto graph:block graph:h-44 graph:w-225">
          <svg
            className="absolute inset-0 hidden graph:block"
            aria-hidden="true"
            width="900"
            height="176"
            viewBox="0 0 900 176"
            fill="none"
          >
            <Edge
              className={v.g1}
              d="M220 88 L330 88"
              dot={v.gd1}
              color="#2e5bff"
            />
            <Edge
              className={v.g2}
              d="M570 88 L680 88"
              dot={v.gd2}
              color="#147a4b"
            />
          </svg>
          <div
            className={`${box} bg-ink-50 graph:top-9 graph:left-0 graph:h-26 graph:w-55`}
          >
            <span className="text-[14px] text-ink-600">The agent</span>
            <span className="text-[17px] leading-[1.25] font-semibold">
              Prepares the reminder
            </span>
          </div>
          <div
            className={`${box} bg-sky graph:top-0 graph:left-82.5 graph:h-44 graph:w-60`}
          >
            <span className="text-[14px] text-ink-600">A colleague</span>
            <span className="text-[17px] leading-[1.25] font-semibold">
              Reads it and decides
            </span>
            <Button className="mt-3 self-start" onClick={v.gToggle}>
              {v.gLabel}
            </Button>
          </div>
          <div
            className={`${box} node border-[1.5px] bg-white graph:top-9 graph:left-170 graph:h-26 graph:w-55`}
            data-lit={lit(v.gBorder)}
            style={{ borderColor: v.gBorder }}
          >
            <span className="text-[14px]" style={{ color: v.gTone }}>
              {v.gState}
            </span>
            <span className="text-[17px] leading-[1.25] font-semibold">
              The client gets the email
            </span>
          </div>
        </div>
      </Window>
      <figcaption className="text-[14px] text-ink-600">
        Press the button. Nothing passes the blue box by itself.
      </figcaption>
    </figure>
  );
}
