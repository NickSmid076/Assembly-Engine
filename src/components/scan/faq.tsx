import { Faq as Questions } from "@/components/shared/faq";

const ITEMS = [
  [
    "Why is it free?",
    "Because it is the quickest way for both of us to see whether there is a project. If there is not, you still have the report.",
  ],
  [
    "Who is it for?",
    "Firms of roughly 5 to 50 people that run on documents and use Microsoft 365. Smaller or larger is fine to ask about.",
  ],
  [
    "Do you need access to our systems?",
    "No. We talk, and you describe or share your screen if you want to. Nothing is installed and no client data changes hands.",
  ],
  [
    "What happens afterwards?",
    "You get the report. If a starter makes sense, it says which one and what it would cost. If you do nothing with it, you will not be chased.",
  ],
] as const;

export function Faq() {
  return <Questions title="Questions about the scan." items={[...ITEMS]} />;
}
