import { useScrollStep } from "@/components/ui/pin";
import { useState } from "react";
import { useStage } from "@/lib/use-stage";

const TASKS = [
  [
    "Missing ID copy, onboarding file 0388",
    "drafting the reminder",
    "Send this reminder?",
    "reminder sent",
  ],
  [
    "Invoice 2026-1184, Veldkamp BV",
    "matching it to the order",
    "Ledger 4400 or 4410?",
    "booked",
  ],
  [
    "Signed contract, client 0412",
    "checking the signature page",
    "Signature page is missing. Ask again?",
    "requested again",
  ],
  [
    "Timesheets, week 50",
    "comparing with the planning",
    "Two gaps. Remind the team?",
    "team reminded",
  ],
  [
    "Supplier statement, December",
    "reconciling",
    "One open item. Ask the supplier?",
    "question sent",
  ],
  [
    "New client form, De Wit Bouw",
    "reading the form",
    "KVK number does not match. Check?",
    "client asked",
  ],
  [
    "Quote follow-up, 14 days old",
    "drafting the follow-up",
    "Send this follow-up?",
    "follow-up sent",
  ],
];

export function useHero() {
  const s = useStage();
  const c: { title: string; sub: string }[][] = [[], [], [], []];
  TASKS.forEach((t, i) => {
    const col = Math.floor((Math.floor((s.sec + i * 3) / 2) % 8) / 2);
    c[col].push({ title: t[0], sub: col === 0 ? "new" : t[col] });
  });
  return { ...s, c, handled: 36 + (Math.floor(s.sec / 2) % 40) };
}

const ANATOMY = [
  [
    "Trigger",
    "A client email lands in the shared inbox, or a deadline passes.",
    "Outlook, in your Microsoft 365",
    "Nothing matches a known task: the agent leaves it alone.",
  ],
  [
    "Read",
    "The agent reads the message and its attachments.",
    "An AI model in your own EU tenant",
    "An unreadable scan is flagged for a colleague.",
  ],
  [
    "Check",
    "It compares what came in with what the file still needs.",
    "Your client system, read-only",
    "Two possible clients: it asks instead of guessing.",
  ],
  [
    "Draft",
    "It writes the reminder, booking or reply in your tone.",
    "Your own templates",
    "Unsure about a fact: it marks the sentence for you.",
  ],
  [
    "Approve",
    "A colleague reads the draft and approves, edits or rejects it.",
    "Teams",
    "No answer within a day: one nudge, then it waits.",
  ],
  [
    "Act",
    "Only then does it send, file or book. The step is logged.",
    "Outlook, SharePoint or your accounting package",
    "A write fails: nothing is left half done, and you are told.",
  ],
];

export function useAnatomy() {
  const s = useStage();
  const step = useScrollStep();
  // A click holds until the visitor scrolls on to another step.
  const [choice, setChoice] = useState<{ i: number; step: number | null }>();
  const picked = choice && choice.step === step ? choice.i : step;
  const active = picked ?? (s.reduce ? 0 : Math.floor(s.sec / 3) % 6);
  const [, anWhat, anWhere, anOff] = ANATOMY[active];
  return {
    ...s,
    anWhat,
    anWhere,
    anOff,
    ansteps: ANATOMY.map(([label], i) => ({
      label,
      pressed: i === active,
      full: i <= active,
      pick: () => setChoice({ i, step }),
    })),
  };
}
