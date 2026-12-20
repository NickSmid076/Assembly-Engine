import { useState } from "react";
import { C, useStage } from "@/lib/use-stage";

const SERVICES = [
  {
    label: "Custom Agents and Automation",
    href: "/services/custom-agents-and-automation",
    window: "Today, 14:10",
    title: "Hand over the routine.",
    blurb:
      "Agents and automations built around your own work. They do the steps, your team approves.",
  },
  {
    label: "Microsoft Cloud and Security",
    href: "/services/microsoft-cloud-and-security",
    window: "Your Microsoft tenant",
    title: "A workspace that is yours, and locked.",
    blurb:
      "A custom Microsoft 365 and Azure workspace with a private assistant, and the security settings that keep client data in.",
  },
  {
    label: "AI Governance",
    href: "/services/ai-governance",
    window: "AI policy, one page",
    title: "Stop guessing what is allowed.",
    blurb:
      "A policy people read, a register of what you use, and AI Act readiness.",
  },
  {
    label: "Web Design and Development",
    href: "/services/web-design-and-development",
    window: "Website, this month",
    title: "Get found, and get the call.",
    blurb:
      "A website built to be found on Google and in AI answers, with ads when you want more.",
  },
];

export function useServices() {
  const s = useStage();
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? (s.reduce ? 0 : Math.floor(s.sec / 7) % 4);
  return {
    ...s,
    windowTitle: SERVICES[active].window,
    isAgents: active === 0,
    isWorkspace: active === 1,
    isGov: active === 2,
    isWeb: active === 3,
    enquiries: 14 + (Math.floor(s.sec / 6) % 5),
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
