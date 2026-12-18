import { Faq as Questions } from "@/components/shared/faq";

const ITEMS = [
  [
    "Does it work with our accounting package?",
    "Most firms we speak to use Exact Online, Twinfield or Nmbrs with Microsoft 365. Whether your setup allows the connection you need is checked in the free scan, before you pay anything.",
  ],
  [
    "Who can see our client data?",
    "Your own staff, as today. The agent runs in your tenant. We only come in when you grant time-boxed access, and every session is logged.",
  ],
  [
    "Can we start during busy season?",
    "Yes. A starter is small on purpose: one document type or one task, live in one to three weeks, without changing how the rest of the office works.",
  ],
  [
    "What if a reminder is wrong?",
    "It never leaves without approval. Your colleague reads the draft, edits it if needed and sends it.",
  ],
] as const;

export function Faq() {
  return (
    <Questions title="Questions accountants ask first." items={[...ITEMS]} />
  );
}
