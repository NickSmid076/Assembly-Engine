import { Faq as Questions } from "@/components/shared/faq";

const ITEMS = [
  [
    "Do we always need AI?",
    "No. If fixed rules do the job, an automation is cheaper and more predictable. An agent is for steps that need reading or judgement. The free scan tells you which one fits.",
  ],
  [
    "What if the agent makes a mistake?",
    "It will, sometimes, like a new colleague. That is why nothing leaves without approval, and why it flags what it is unsure about instead of guessing.",
  ],
  [
    "Which systems can it work with?",
    "Microsoft 365 is the base: Outlook, SharePoint and Teams. Whether your accounting or client system allows a connection is checked in the free scan, before you pay anything.",
  ],
  [
    "How much of my team’s time does a build take?",
    "For a starter, about two hours: one conversation about the task and one to test it. A full build needs a contact person for a short weekly check.",
  ],
  [
    "Who owns the code?",
    "You do. It lives in your tenant, with documentation a different developer can follow.",
  ],
] as const;

export function Faq() {
  return <Questions title="Questions about agents and automation." items={[...ITEMS]} />;
}
