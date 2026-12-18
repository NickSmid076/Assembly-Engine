import { useStage } from "@/lib/use-stage";

const MAILS = [
  [
    "First Tuesday of January",
    "Five small jobs to hand over before busy season",
  ],
  [
    "First Tuesday of February",
    "What to tell staff about free chatbots, in four sentences",
  ],
  ["First Tuesday of March", "A reminder email that clients answer"],
  [
    "First Tuesday of April",
    "How to measure whether an automation was worth it",
  ],
];

export function useNewsletter() {
  const s = useStage();
  const active = Math.floor(s.sec / 2) % 4;
  return {
    ...s,
    mails: MAILS.map(([when, subject], i) => ({
      when,
      subject,
      on: i === active,
    })),
  };
}
