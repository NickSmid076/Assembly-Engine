import { Faq as Questions } from "@/components/shared/faq";

const ITEMS = [
  [
    "Is this the same as Microsoft Copilot?",
    "No. Copilot is a general assistant. This is built around your own procedures and documents, and every answer points to its source. Some firms use both.",
  ],
  [
    "What if an answer is wrong?",
    "Each answer shows the document and page it came from, so checking takes one click. If the assistant finds no source, it says so instead of guessing.",
  ],
  [
    "Do we have to tidy our folders first?",
    "Not for a starter. We pick one source that is in reasonable shape. The scan tells you which folders would need work before a wider rollout.",
  ],
  [
    "Can it read scans and photos?",
    "Usually, if a person can read them. Poor scans are flagged and passed to a colleague.",
  ],
] as const;

export function Faq() {
  return (
    <Questions title="Questions about the workspace." items={[...ITEMS]} />
  );
}
