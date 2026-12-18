import { useScrollStep } from "@/components/ui/pin";
import { L, edgeLight, useStage } from "@/lib/use-stage";

const ASSETS = [
  [
    "Source code",
    "The code sits in your own repository. Any developer can read it and carry on.",
  ],
  [
    "Documentation",
    "Each workflow is written up in plain language: what it does, and why.",
  ],
  [
    "Accounts and keys",
    "Every account is in your firm’s name. I never hold your passwords.",
  ],
  ["Logs", "The record of every run stays with you."],
  [
    "Runbook",
    "A step-by-step guide for the next person: how to change it, and how to switch it off.",
  ],
];

export function useHero() {
  const s = useStage();
  const active = Math.floor(s.sec / 3) % 5;
  const on = ASSETS.map((_, i) => i === active);
  return {
    ...s,
    ae: on.map(edgeLight),
    ad: on.map(s.dot),
    assets: ASSETS.map(([name], i) => ({
      name,
      top: 44 + 66 * i,
      border: on[i] ? L.green : L.line,
      tone: on[i] ? L.green : L.muted,
      state: "held by you",
    })),
    assetFrom: `Handed over: ${ASSETS[active][0]}`,
    assetText: ASSETS[active][1],
  };
}

const PROMISES = [
  [
    "It stays yours",
    "Code, accounts, documents and logs live in your own tenant. If we stop working together, nothing has to be moved.",
  ],
  [
    "It is measured",
    "Before we start we agree on one number, such as hours a week spent chasing documents. Four weeks after go-live we measure it again.",
  ],
  [
    "A person decides",
    "Nothing goes to a client or into your books without one of your colleagues approving it.",
  ],
  [
    "I say what it cannot do",
    "If a task is a poor fit for AI, the scan report says so, and tells you what I would do instead.",
  ],
];

export function usePromises() {
  const s = useStage();
  const active = useScrollStep() ?? Math.floor(s.sec / 3) % 4;
  return {
    ...s,
    holds: PROMISES.map(([title, body], i) => ({
      title,
      body,
      on: i === active,
    })),
  };
}
