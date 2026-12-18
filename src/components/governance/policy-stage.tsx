import {
  PolicyStage as Stage,
  type Situation,
} from "@/components/shared/policy-stage";

const SITUATIONS: Situation[] = [
  [
    "Rewrite an email to a client",
    "Yes",
    "No client file is attached, and you read it before it goes out.",
    "good",
  ],
  [
    "Summarise a client’s annual accounts",
    "In the private assistant",
    "Client data only goes into the assistant inside our own tenant.",
    "check",
  ],
  [
    "Paste a payroll export into a free chatbot",
    "No",
    "Personal data never goes into a public tool.",
    "stop",
  ],
  [
    "Translate a contract on a free website",
    "No",
    "Use the private assistant. It translates too.",
    "stop",
  ],
  [
    "Let AI take notes in a client call",
    "Ask first",
    "The client hears that AI takes notes and can say no.",
    "check",
  ],
  [
    "Draft a LinkedIn post",
    "Yes",
    "Public information only, and a person checks it.",
    "good",
  ],
];

export function PolicyStage() {
  return (
    <Stage
      situations={SITUATIONS}
      note="Example rules. Yours are agreed with your team in the starter."
    />
  );
}
