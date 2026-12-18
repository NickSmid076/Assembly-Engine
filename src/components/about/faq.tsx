import { Faq as Questions } from "@/components/shared/faq";

const ITEMS = [
  [
    "What if you are ill or on holiday?",
    "What I built keeps running in your tenant without me. For changes there is a runbook, and Care clients get the planned absences in advance.",
  ],
  [
    "What happens when you graduate?",
    "The plan is to grow Assembly Engine into a small team. Either way you are not locked in, because everything is yours and documented.",
  ],
  [
    "Can a student handle confidential work?",
    "I never need your client data to build. I work with fictional data, and access to your tenant is opened by you, for a set time, and logged.",
  ],
  [
    "Can we meet in person?",
    "Yes, in and around Breda. Everything else works remotely.",
  ],
] as const;

export function Faq() {
  return (
    <Questions
      title="Fair questions about a one-person firm."
      items={[...ITEMS]}
    />
  );
}
