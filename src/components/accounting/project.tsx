import { Pricing } from "@/components/shared/pricing";

const STEPS = [
  {
    price: "Free",
    when: "45 minutes",
    name: "A call and a written report",
    text: "We look at one or two tasks that cost your office the most time and check whether your data and software allow it. You keep the report either way.",
  },
  {
    price: "€500",
    when: "1 to 3 weeks",
    name: "One starter, live",
    text: "One document type or one task, running in your own environment, outside your busiest weeks if you prefer.",
  },
  {
    price: "You decide",
    when: "no obligation",
    name: "Expand, or stop there",
    text: "If it saves time, we agree a fixed price for the full workflow. If it does not, you have lost very little.",
  },
];

export function Project() {
  return (
    <Pricing
      title="How a first project goes at an accounting firm."
      rows={STEPS}
    />
  );
}
