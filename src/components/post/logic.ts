import { useState } from "react";
import { DIM, L, edgeLight, useStage } from "@/lib/use-stage";

const TASKS: { title: string; why: string; keep: boolean }[] = [
  {
    title: "Chasing a missing bank statement",
    why: "Same steps every week",
    keep: false,
  },
  {
    title: "Deciding whether to take on a client",
    why: "Judgement with consequences",
    keep: true,
  },
  {
    title: "Reading the VAT amount from an invoice",
    why: "Clear right and wrong",
    keep: false,
  },
  {
    title: "Telling a client the figures are worse",
    why: "A difficult conversation",
    keep: true,
  },
  {
    title: "Sorting the shared inbox",
    why: "A mistake is cheap to catch",
    keep: false,
  },
  {
    title: "Advising on a doubtful item",
    why: "Your name goes underneath",
    keep: true,
  },
  {
    title: "Reminding the team about timesheets",
    why: "Nobody was hired for it",
    keep: false,
  },
  {
    title: "A filing you do twice a year",
    why: "Costs more to build than it saves",
    keep: true,
  },
];

export function useSorting() {
  const s = useStage();
  const phase = s.reduce ? 9 : s.sec % 11;
  const cards = TASKS.map((t, i) => ({ ...t, op: phase > i ? 1 : DIM.light }));
  return {
    ...s,
    sortA: cards.filter((c) => !c.keep),
    sortB: cards.filter((c) => c.keep),
    sortNow: phase < 8 ? TASKS[phase].title : "All eight sorted",
  };
}

export function useHandover() {
  const s = useStage();
  const [sent, setSent] = useState(false);
  return {
    ...s,
    g1: edgeLight(true),
    gd1: s.dot(true),
    g2: sent ? "edge-l on" : "edge-l stop",
    gd2: s.dot(sent),
    gLabel: sent ? "Take it back" : "Approve and send",
    gToggle: () => setSent(!sent),
    gBorder: sent ? L.green : L.line,
    gTone: sent ? L.green : L.red,
    gState: sent ? "sent after approval" : "held until approved",
  };
}
