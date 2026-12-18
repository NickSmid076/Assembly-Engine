import { useScrollStep } from "@/components/ui/pin";
import { useStage } from "@/lib/use-stage";

const PARTS = [
  [
    "A summary you can forward",
    "Three sentences for a partner who was not on the call.",
  ],
  [
    "The tasks worth handing over",
    "One to three tasks, each with a rough number of hours a week and how sure we are.",
  ],
  [
    "Whether your data is ready",
    "Documents, systems, permissions and rules, each marked ready, needs work or missing.",
  ],
  [
    "One suggested first step",
    "The smallest thing that would prove it works, and what to measure. Or the advice to wait.",
  ],
];

export function useReport() {
  const s = useStage();
  const phase = s.reduce ? 11 : s.sec % 12;
  const active = phase < 3 ? 0 : phase < 5 ? 1 : phase < 7 ? 2 : 3;
  return {
    ...s,
    r: [1, 3, 5, 7].map((from) => (phase >= from ? 1 : 0)),
    rparts: PARTS.map(([title, body], i) => ({
      title,
      body,
      on: i === active,
    })),
  };
}

export const AGENDA = [
  {
    price: "0 to 10 min",
    name: "Your week",
    text: "Where the hours go, and which tasks people dread.",
  },
  {
    price: "10 to 25 min",
    name: "Two tasks in detail",
    text: "Step by step: who does what, in which system, and what goes wrong.",
  },
  {
    price: "25 to 35 min",
    name: "Your data and software",
    text: "Where the documents live, what your packages allow, who may see what.",
  },
  {
    price: "35 to 45 min",
    name: "Rules and risks",
    text: "Which AI tools are already in use, and what your clients expect.",
  },
];

export function useAgenda() {
  const s = useStage();
  return { ...s, active: useScrollStep() ?? Math.floor(s.sec / 3) % 4 };
}
