"use client";
import { lit } from "@/lib/use-stage";

import { LockKeyhole as Lock } from "lucide-react";
import { PauseButton } from "@/components/ui/stage";
import { Button } from "@/components/ui/button";
import { useTrust } from "./logic";

export function TrustStage() {
  const v = useTrust();
  return (
    <div
      {...v.stage}
      className="grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(min(460px,100%),1fr))] gap-6 items-start"
    >
      <div className="flex flex-col min-w-0">
        <div className="border border-signal-dark rounded-lg p-5.5 flex flex-col gap-4 bg-signal/8">
          <div className="flex items-center gap-2 text-[14px] font-medium text-signal-dark">
            <Lock aria-hidden size={16} />
            Your Microsoft 365 or Azure tenant, EU data zone
          </div>
          <div className="grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(min(150px,100%),1fr))] gap-3">
            {v.chips.map((c, i) => (
              <div
                key={i}
                className="node bg-raised border-[1.5px] rounded-md p-3.5 flex flex-col gap-1"
                data-lit={lit(c.border)}
                style={{ borderColor: c.border }}
              >
                <span className="text-[15px] font-semibold">{c.title}</span>
                <span className="text-[13px] text-on-dark-muted">{c.sub}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-3">
          {v.outside.map((o, i) => (
            <div
              key={i}
              className="node flex flex-col items-center gap-1.5 min-w-0"
              data-on={o.op === 1}
              style={{ opacity: o.op }}
            >
              <span
                className="relative h-14"
                style={{ borderLeft: `2px ${o.line} ${o.color}` }}
                aria-hidden="true"
              >
                {o.tag !== "no access" && (
                  <span
                    className={`absolute -left-1.5 top-0 size-2.5 rounded-[2px] ${o.tag === "blocked" ? "bounce" : "pass"}`}
                    style={{
                      backgroundColor: o.color,
                      animationDelay: `${i * 0.7}s`,
                    }}
                  />
                )}
              </span>
              <span
                className="text-[13px] border px-2 py-0.75 rounded-sm whitespace-nowrap"
                style={{ color: o.color, borderColor: o.color }}
              >
                {o.tag}
              </span>
              <div
                className="w-full rounded-md p-3 flex flex-col gap-1 text-center"
                style={{ border: `1px dashed ${o.color}` }}
              >
                <span className="text-[14px] font-semibold">{o.title}</span>
                <span className="text-[12px] text-on-dark-muted leading-[1.4]">
                  {o.sub}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-4 min-w-0">
        <div className="box-content bg-raised border border-white/10 rounded-lg p-5 flex flex-col gap-2 min-h-52.5">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="text-[13px] text-on-dark-muted">
              Audit log, kept in your tenant
            </span>
            <span className="flex items-center gap-2.5">
              <span className="text-[13px] text-on-dark-muted">
                Demo, fictional events
              </span>
              <PauseButton paused={v.paused} onToggle={v.toggle} />
            </span>
          </div>
          {v.audit.map((a) => (
            <div
              key={a.time}
              className="in flex gap-3 font-mono text-[13px] leading-[1.5]"

              style={{ opacity: a.op }}
            >
              <span className="text-on-dark-muted flex-none">{a.time}</span>
              <span className="text-on-dark">{a.text}</span>
              <span
                className="ml-auto whitespace-nowrap"
                style={{ color: a.color }}
              >
                {a.verdict}
              </span>
            </div>
          ))}
        </div>
        <div className="bg-white text-ink rounded-lg p-5 flex flex-col gap-3">
          <span className="text-[13px] text-ink-600">You hold the key</span>
          <p className="text-[17px] leading-[1.45] font-medium">
            We have no standing access. When something needs maintenance, you
            open the door, for as long as you choose.
          </p>
          <div className="flex items-center gap-4 flex-wrap">
            <Button
              variant="primary"
              size="md"
              type="button"
              onClick={v.grantToggle}
            >
              {v.grantLabel}
            </Button>
            <span
              className="text-[15px] font-semibold"
              style={{ color: v.grantColor }}
            >
              {v.grantStatus}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
