import { Pricing as Prices } from "@/components/shared/pricing";

const ROWS = [
  {
    price: "€500",
    when: "1 to 3 weeks",
    name: "Starter",
    text: "A small workspace on one source, one document type read automatically, or a security baseline check of your tenant. Counts toward a full build within 60 days.",
  },
  {
    price: "Fixed",
    when: "quoted in writing",
    name: "Full build",
    text: "More sources and document types, the infrastructure put in order and the security gaps closed, with a handover.",
  },
  {
    price: "From €250",
    when: "a month, stop any month",
    name: "Care and Run",
    text: "New documents added, accuracy and security settings checked, updates when Microsoft changes something.",
  },
];

export function Pricing() {
  return (
    <Prices
      title="What it costs, in three steps."
      rows={ROWS}
      note="Microsoft charges you directly for the AI model you use. For a small office this is usually a modest monthly amount, and we estimate it in the scan."
    />
  );
}
