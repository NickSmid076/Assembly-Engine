import { useScrollStep } from "@/components/ui/pin";
import { L, useStage } from "@/lib/use-stage";

const AFTER = [
  ["Now", "Your message arrives", "Straight to one inbox."],
  ["Same day", "Nick reads it", "A person, every time."],
  [
    "Within one working day",
    "You get a reply",
    "With an answer, or one question back.",
  ],
  ["If useful", "A 30-minute call", "You pick the time. No slides."],
];

export function useAfter() {
  const s = useStage();
  const step = useScrollStep();
  const active = step ?? (s.reduce ? 3 : Math.floor(s.sec / 2) % 4);
  return {
    ...s,
    after: AFTER.map(([when, title, body], i) => ({
      when,
      title,
      body,
      on: i === active,
      full: i <= active,
    })),
  };
}

export function useLeaveOut() {
  const s = useStage();
  const on = [0, 1, 2].map((i) => i === Math.floor(s.sec / 2) % 3);
  return {
    ...s,
    be: on.map((b) => (b ? "edge-l stop" : "edge-l")),
    bd: on.map(s.dot),
    bb: on.map((b) => (b ? L.red : L.line)),
    bs: on.map((b) => (b ? "stops here" : "not needed")),
  };
}
