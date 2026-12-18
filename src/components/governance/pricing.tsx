import { Pricing as Prices } from "@/components/shared/pricing";

const ROWS = [
  {
    price: "€500",
    when: "1 week",
    name: "Starter",
    text: "Policy, register and team session. Counts toward the readiness track within 60 days.",
  },
  {
    price: "Fixed",
    when: "quoted in writing",
    name: "AI Act readiness",
    text: "Each tool mapped to its risk class, the gaps listed and closed, and a file you can show a client or supervisor.",
  },
  {
    price: "Yearly",
    when: "or when something changes",
    name: "Review",
    text: "Register and policy updated when you add a tool or the rules move.",
  },
];

export function Pricing() {
  return <Prices title="What it costs, in three steps." rows={ROWS} />;
}
