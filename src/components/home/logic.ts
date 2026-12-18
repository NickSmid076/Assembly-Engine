import { useState } from "react";
import { C, useStage } from "@/lib/use-stage";

const SERVICES = [
  {
    label: "Back-Office Agents",
    href: "/services/back-office-agents",
    window: "Today, 14:10",
    title: "Hand over the chasing.",
    blurb:
      "One task goes to an AI agent. It does the routine steps, your team approves.",
  },
  {
    label: "Private AI Workspace",
    href: "/services/private-ai-workspace",
    window: "Ask your files",
    title: "Ask your own files anything.",
    blurb:
      "A private assistant that knows your procedures and reads your documents for you.",
  },
  {
    label: "AI Governance",
    href: "/services/ai-governance",
    window: "AI policy, one page",
    title: "Stop guessing what is allowed.",
    blurb:
      "A policy people read, a register of what you use, and AI Act readiness.",
  },
];

export function useServices() {
  const s = useStage();
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? (s.reduce ? 0 : Math.floor(s.sec / 7) % 3);
  return {
    ...s,
    windowTitle: SERVICES[active].window,
    isAgents: active === 0,
    isWorkspace: active === 1,
    isGov: active === 2,
    handled: 36 + (s.sec % 24),
    svcs: SERVICES.map((v, i) => ({
      ...v,
      pressed: i === active,
      pick: () => setPicked(i),
    })),
  };
}

const EVENTS = [
  {
    text: "agent read client file 0412",
    verdict: "inside",
    color: C.green,
    at: 0,
  },
  {
    text: "model call, EU data zone",
    verdict: "inside",
    color: C.green,
    at: 2,
  },
  {
    text: "paste into a public chatbot",
    verdict: "blocked",
    color: C.red,
    at: -1,
  },
  {
    text: "approval by Marit in Teams",
    verdict: "inside",
    color: C.green,
    at: 4,
  },
  {
    text: "sign-in from an unknown laptop",
    verdict: "blocked",
    color: C.red,
    at: -2,
  },
  { text: "log entry written", verdict: "inside", color: C.green, at: 5 },
];
const CHIPS = [
  ["Your documents", "SharePoint, OneDrive"],
  ["Your business systems", "Read-only by default"],
  ["AI model", "Deployed in the EU"],
  ["The agent", "Your custom code"],
  ["Approvals", "Your staff, in Teams"],
  ["Logs", "Every step recorded"],
];
const pad = (n: number) => String(n).padStart(2, "0");

export function useTrust() {
  const s = useStage();
  const [openedAt, setOpenedAt] = useState<number | null>(null);
  const left = openedAt === null ? 0 : Math.max(0, 60 - 5 * (s.sec - openedAt));
  const open = left > 0;
  const now = EVENTS[(s.sec + 4) % 6];
  return {
    ...s,
    chips: CHIPS.map(([title, sub], i) => ({
      title,
      sub,
      border: i === now.at || i === 3 ? C.green : "rgba(255,255,255,0.10)",
    })),
    outside: [
      {
        title: "Public AI chatbot",
        sub: "Client data stays out, by policy and settings",
        tag: "blocked",
        color: C.red,
        line: "dashed",
        op: 1,
      },
      {
        title: "Unknown laptop",
        sub: "No sign-in without your own checks",
        tag: "blocked",
        color: C.red,
        line: "dashed",
        op: 1,
      },
      {
        title: "Assembly Engine",
        sub: "Builds and tests with fictional data",
        tag: open ? `open, ${left} min left` : "no access",
        color: open ? C.green : C.muted,
        line: open ? "solid" : "dashed",
        op: 1,
      },
    ],
    audit: [4, 3, 2, 1, 0].map((back) => {
      const i = s.sec + 4 - back;
      return {
        ...EVENTS[i % 6],
        time: `09:${14 + Math.floor(i / 60)}:${pad(i % 60)}`,
        op: back === 0 ? 1 : DIM_LOG,
      };
    }),
    grantLabel: open ? "Close the door now" : "Open the door for 60 minutes",
    grantStatus: open
      ? `Access open. Closes by itself in ${left} minutes.`
      : "Door closed. Assembly Engine has no access.",
    grantColor: open ? "#147a4b" : "#4a5872",
    grantToggle: () => setOpenedAt(open ? null : s.sec),
  };
}
const DIM_LOG = 0.8;
