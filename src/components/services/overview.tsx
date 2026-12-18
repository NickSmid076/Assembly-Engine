import type { ReactNode } from "react";
import { MoreLink } from "@/components/shared/more-link";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { cn } from "@/lib/cn";

type Service = {
  name: string;
  title: string;
  text: string;
  points: string[];
  starter: string;
  href: string;
  preview: ReactNode;
};

const line = "flex items-baseline justify-between gap-4 py-3";

const SERVICES: Service[] = [
  {
    name: "Back-Office Agents",
    title: "An agent takes over one routine task.",
    text: "Chasing documents, coding invoices, sorting a shared inbox. The agent does the steps and stops when a person needs to decide.",
    points: [
      "One task, running in your own Microsoft 365",
      "Every outgoing message approved by your team",
      "A log of each step it took",
    ],
    starter: "Starter: one task automated, live in 1 to 3 weeks.",
    href: "/services/back-office-agents",
    preview: (
      <>
        <p className={line}>
          <span>Read the client file</span>
          <span className="text-success">done</span>
        </p>
        <p className={line}>
          <span>Bank statement November is missing</span>
          <span className="text-warning">found</span>
        </p>
        <p className={line}>
          <span>Reminder drafted</span>
          <span className="text-success">done</span>
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-md bg-tint p-4">
          <span className="font-semibold">Send this reminder?</span>
          <span className="rounded-md bg-signal px-4 py-2 font-semibold text-white">
            Approve
          </span>
        </div>
      </>
    ),
  },
  {
    name: "Private AI Workspace and Document Intelligence",
    title: "A private assistant that knows your files.",
    text: "Ask a question and get the answer with the page it came from. Incoming documents are read, named and filed for you.",
    points: [
      "Answers only from files the person may open",
      "Runs in your own tenant, in the EU",
      "Each answer points to its source",
    ],
    starter:
      "Starter: one source of up to 50 documents, or one document type read automatically.",
    href: "/services/private-ai-workspace",
    preview: (
      <div className="flex flex-col gap-3">
        <p className="max-w-[85%] self-end rounded-md bg-ink px-4 py-3 text-white">
          Where is the notice period in this lease?
        </p>
        <p className="max-w-[90%] rounded-md bg-ink-50 px-4 py-3">
          Twelve months, in writing.
          <span className="mt-1 block text-[14px] text-ink-600">
            Source: Lease Havenstraat, page 4
          </span>
        </p>
      </div>
    ),
  },
  {
    name: "AI Governance",
    title: "Clear rules for the AI your team already uses.",
    text: "A one-page policy, a register of the tools in use and a plan for the EU AI Act, written so people read it.",
    points: [
      "A policy that fits on one page",
      "A register of every AI tool and what it may touch",
      "A 45-minute session with your team",
    ],
    starter: "Starter: policy, register and team session in one week.",
    href: "/services/ai-governance",
    preview: (
      <>
        <p className={line}>
          <span>Private assistant</span>
          <span className="text-success">client files allowed</span>
        </p>
        <p className={line}>
          <span>Meeting notes tool</span>
          <span className="text-warning">internal only</span>
        </p>
        <p className={line}>
          <span>Public chatbot</span>
          <span className="text-danger">no client data</span>
        </p>
      </>
    ),
  },
];

export function Overview() {
  return (
    <section>
      <Container className="flex flex-col gap-12 py-28">
        <h2 className="type-title max-w-180">
          <Words>Three services. Each one starts small.</Words>
        </h2>
        <div className="rvs grid gap-4 lg:grid-cols-2">
          {SERVICES.map((s, i) => (
            <article
              key={s.name}
              className={cn(
                "group grid overflow-clip rounded-lg bg-tint",
                i === 0 && "lg:col-span-2 lg:grid-cols-2",
                i > 0 && "grid-rows-[1fr_auto]",
              )}
            >
              <div className="flex flex-col items-start gap-4 p-6 sm:p-10">
                <span className="text-[15px] font-semibold text-signal">
                  {s.name}
                </span>
                <h3 className="text-[length:clamp(26px,2.5vw,34px)] leading-[1.12] font-medium tracking-[-0.035em]">
                  {s.title}
                </h3>
                <p className="text-[17px] leading-[1.55] text-ink-600">
                  {s.text}
                </p>
                <ul className="flex flex-col gap-1.5 text-[16px] leading-[1.5]">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="text-[16px] leading-[1.5] text-ink-600">
                  <span className="mb-1 block text-[28px] font-medium tracking-[-0.035em] text-ink">
                    From €500
                  </span>
                  {s.starter}
                </p>
                <MoreLink href={s.href}>How it works, with a demo</MoreLink>
              </div>
              <div
                className={cn(
                  "flex px-4 sm:px-10",
                  i === 0 ? "items-end lg:pt-16 lg:pl-0" : "h-60",
                )}
              >
                <div className="sheet window -mb-4 w-full rounded-lg p-5 pb-9 text-[15px] leading-[1.45] sm:p-6 sm:pb-10">
                  <p className="pb-2 text-[13px] text-ink-600">Example</p>
                  {s.preview}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
