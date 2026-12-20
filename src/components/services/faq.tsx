import { Faq as Questions } from "@/components/shared/faq";

const ITEMS = [
  [
    "Do we need all four?",
    "No. Most firms start with one. The three AI services share the same base, so adding a second later is quicker.",
  ],
  [
    "What does the €500 starter buy?",
    "For the three AI services, a small, working piece: one task, one document type or one policy. It runs in your own environment, and the amount counts toward a full build within 60 days.",
  ],
  [
    "What does a full build cost?",
    "That depends on the task and your systems. You get a fixed price in writing after the scan or the starter, before you commit to anything.",
  ],
  [
    "Is this built on a platform we then have to rent?",
    "No. It is custom code that runs in your own Microsoft or Azure environment. You pay Microsoft for what you use, as you do today.",
  ],
] as const;

export function Faq() {
  return <Questions title="Questions about the services." items={[...ITEMS]} />;
}
