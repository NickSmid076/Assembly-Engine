"use client";

import {
  Calculator,
  Check,
  FileText,
  FolderOpen,
  Mail,
  MessageSquare,
  PenLine,
  ScanText,
  Send,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Burst } from "@/components/ui/burst";
import { Button } from "@/components/ui/button";
import { DemoNote, PauseButton } from "@/components/ui/stage";
import type { AgentScene } from "@/lib/agent-scenes";
import { cn } from "@/lib/cn";
import { useAgentReplay } from "./use-agent-replay";

const ICONS: Record<string, LucideIcon> = {
  Outlook: Mail,
  Email: Send,
  CRM: Users,
  "Finance system": Calculator,
  "Exact Online": Calculator,
  SharePoint: FolderOpen,
  "Knowledge base": FolderOpen,
  "Document system": FolderOpen,
  "Practice system": Users,
  "Project system": Users,
  Teams: MessageSquare,
  "AI model, EU": ScanText,
  "Your tone of voice": PenLine,
  Answer: PenLine,
};

/** The agent as your team would see it: the task, the steps, the file and the question. */
export function AgentWindow({
  scenes,
  role,
}: {
  scenes: AgentScene[];
  role: string;
}) {
  const v = useAgentReplay(scenes);
  const reading = v.step === 3 && !v.reduce;
  return (
    <div
      {...v.stage}
      className="window relative rounded-lg text-ink"
      id="agent-window"
    >
      <div className="flex min-h-14 items-center justify-between gap-4 border-b border-ink-100 pr-2 pl-5">
        <span className="text-[15px] font-semibold">Agent at work</span>
        <span className="flex items-center gap-3">
          <DemoNote />
          <PauseButton
            paused={v.paused}
            onToggle={v.toggle}
            className="border-transparent text-ink-600 hover:bg-ink-50 hover:text-ink"
          />
        </span>
      </div>

      <div className="grid graph:grid-cols-[248px_1fr_380px]">
        <div className="flex flex-col gap-4 border-ink-100 bg-ink-25 p-3 max-graph:border-b graph:rounded-bl-lg graph:border-r">
          <div
            className="grid gap-1 sm:max-graph:grid-cols-2"
            role="group"
            aria-label="Choose what the agent does"
          >
            {v.scenes.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={s.pick}
                aria-pressed={s.pressed}
                className="tab min-h-11 rounded-md border border-transparent px-3 py-2 text-left text-[15px] leading-[1.3] font-medium text-ink-600 hover:text-ink aria-pressed:border-ink-100 aria-pressed:bg-white aria-pressed:text-ink aria-pressed:shadow-hover"
              >
                {s.label}
              </button>
            ))}
          </div>
          <p className="mt-auto px-3 pb-2 text-[13px] leading-[1.5] text-ink-600 max-graph:hidden">
            A replay on fictional data. Everything runs in the client’s own
            tenant.
          </p>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="inline-flex size-9 flex-none items-center justify-center rounded-tile bg-ink text-[13px] font-semibold text-white"
            >
              MV
            </span>
            <p className="text-[15px] leading-[1.45]">
              <span className="text-ink-600">Marit, {role}</span>
              <br />
              <span className="text-[18px] font-medium tracking-[-0.01em]">
                {v.ask}
              </span>
            </p>
          </div>

          <ol className="mt-6 flex flex-col">
            {v.nodes.map((n, i) => {
              const on = v.step >= i + 1;
              const done = i === 4 || i === 5 ? v.approved : v.step > i + 1;
              const held = i === 5 && on && !v.approved;
              const Icon = ICONS[n.sys] ?? FileText;
              const flagged = i === 2 && done;
              return (
                <li
                  key={n.label}
                  className="relative grid grid-cols-[36px_1fr] items-center gap-x-3 pb-5 last:pb-0 sm:grid-cols-[36px_1fr_auto]"
                >
                  {i < 5 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-9 bottom-0 left-[17px] w-0.5 bg-ink-100"
                    >
                      <span
                        className="link-fill absolute inset-0 bg-signal"
                        data-full={i === 4 ? v.approved : v.step > i + 1}
                      />
                    </span>
                  )}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "node inline-flex size-9 items-center justify-center rounded-md border bg-white",
                      !on && "border-ink-100 text-ink-400",
                      on && !done && !held && "border-signal text-signal",
                      held && "border-ink-100 text-ink-400",
                      done && "border-ink-200 text-ink",
                    )}
                    data-lit={on && !held}
                  >
                    <Icon size={17} strokeWidth={1.75} />
                  </span>
                  <span
                    className={cn(
                      "tab text-[16px] leading-[1.35]",
                      on ? "text-ink" : "text-ink-500",
                    )}
                  >
                    {n.label}
                    <span className="block text-[13px] text-ink-500">
                      {n.sys}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[14px] whitespace-nowrap max-sm:col-start-2",
                      flagged || (i === 4 && on && !done)
                        ? "font-medium text-warning"
                        : done
                          ? "text-ink-600"
                          : on && !held
                            ? "font-medium text-signal"
                            : "text-ink-500",
                    )}
                  >
                    {done && !flagged && (
                      <Check aria-hidden size={15} className="text-success" />
                    )}
                    {on || done ? n.pill : ""}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="relative flex flex-col gap-4 border-ink-100 bg-ink-25 p-5 max-graph:border-t sm:p-7 graph:rounded-br-lg graph:border-l graph:pb-52">
          <div className="relative overflow-hidden rounded-md border border-ink-100 bg-white p-5 shadow-hover">
            <p className="text-[17px] font-semibold tracking-[-0.01em]">
              {v.docTitle}
            </p>
            <dl className="mt-4 flex flex-col gap-1">
              {v.fields.map((f, i) => {
                const [label, value] = f.text.split(": ");
                const read = f.op === 1;
                return (
                  <div
                    key={f.text}
                    className={cn(
                      "tab -mx-2 rounded-sm px-2 py-2",
                      read && (i === 1 ? "bg-warning-soft" : "bg-tint"),
                    )}
                    style={{ transitionDelay: read ? `${i * 220}ms` : "0ms" }}
                  >
                    <dt className="text-[13px] text-ink-600">{label}</dt>
                    <dd
                      className={cn(
                        "relative w-fit text-[16px] font-medium",
                        read && i === 1 && "text-warning",
                      )}
                    >
                      {/* Covered until the agent has read it. */}
                      <span
                        aria-hidden="true"
                        className="cover absolute inset-y-0 -inset-x-0.5 rounded-sm bg-ink-100"
                        data-read={read}
                        style={{
                          transitionDelay: read ? `${i * 220}ms` : "0ms",
                        }}
                      />
                      {value}
                    </dd>
                  </div>
                );
              })}
            </dl>
            {reading && (
              <span
                aria-hidden="true"
                className="sweep absolute inset-x-0 top-0 h-16 border-b-2 border-signal bg-signal/10"
              />
            )}
          </div>

          <div
            className="ask-card flex min-h-50 flex-col gap-3 rounded-lg bg-white p-5 graph:absolute graph:-right-7 graph:-bottom-9 graph:w-92"
            data-open={v.hasDraft}
          >
            <span className="flex items-center gap-2 text-[14px] text-ink-600">
              <MessageSquare aria-hidden size={16} strokeWidth={1.75} />
              {v.hasDraft ? "Marit, is this right?" : "Waiting for a person"}
            </span>
            {v.hasDraft ? (
              <>
                <p className="text-[17px] leading-[1.45]">{v.draft}</p>
                {v.approved ? (
                  <span className="stamp relative mt-auto inline-flex min-h-11 items-center gap-2 self-start text-[16px] font-semibold text-success">
                    <Burst />
                    <Check aria-hidden size={18} />
                    {v.approvedLabel}
                  </span>
                ) : (
                  <Button className="mt-auto self-start" onClick={v.approve}>
                    {v.approveLabel}
                  </Button>
                )}
              </>
            ) : (
              <p className="text-[15px] leading-[1.5] text-ink-600">
                Nothing yet. The agent only stops here when it needs a decision.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
