import { RegisterStage, type Tool } from "@/components/shared/register-stage";

const REGISTER: Tool[] = [
  [
    "Free public chatbot",
    "Rewriting emails",
    "Sometimes pasted in",
    "replace",
    "stop",
  ],
  [
    "Copilot in Microsoft 365",
    "Summaries, drafts",
    "Stays in Microsoft 365",
    "allowed, with rules",
    "good",
  ],
  [
    "Translation website",
    "Letters to clients",
    "Whole documents",
    "no client documents",
    "check",
  ],
  [
    "Meeting note-taker",
    "Client calls",
    "Voices and names",
    "ask the client first",
    "check",
  ],
  [
    "AI in the accounting package",
    "Invoice recognition",
    "Yes, by contract",
    "allowed",
    "good",
  ],
  [
    "Private assistant",
    "Questions on own files",
    "Stays in your tenant",
    "allowed",
    "good",
  ],
];

export function HeroStage() {
  return (
    <RegisterStage
      title="AI register, Lindehof Administratie"
      tools={REGISTER}
      found="AI tools found in one conversation with the team"
      note="An example register for a fictional firm of 14. Yours will look different, and usually longer than you expect."
    />
  );
}
