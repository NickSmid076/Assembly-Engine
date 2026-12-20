import { Faq as Questions } from "@/components/shared/faq";

const FAQ = [
  [
    "Where does our data go?",
    "Nowhere new. The agent and the AI model run inside your own Microsoft 365 or Azure tenant, in the EU data zone. We hold no client data.",
  ],
  [
    "Is a one-person firm reliable?",
    "A fair question. Everything is built in your environment, documented and handed over, so it keeps running without us. Scope and price are fixed in writing before we start.",
  ],
  [
    "What does €500 buy?",
    "One clearly scoped starter: one task automated, one document type read, or a starter AI policy with a register. The fee counts toward a full build if you continue within 60 days.",
  ],
  [
    "What if the AI makes a mistake?",
    "Nothing leaves your firm without approval. The agent prepares the work, a person approves it, and every step is logged.",
  ],
  [
    "Do you replace Copilot or ChatGPT?",
    "No. We build on what you already license and add what those tools leave out: your procedures, your documents and your approval steps.",
  ],
  [
    "Do you also build websites?",
    "Yes. Website fixes, new websites, findability on Google and in AI answers, and ads are one service with four packages. The Energielabel Breda site is an example.",
  ],
  [
    "What happens if you stop?",
    "You keep everything. Code, configuration and documentation live in your tenant and are yours after the final payment.",
  ],
] as const;

export function Faq() {
  return <Questions title="Questions firms ask first." items={[...FAQ]} />;
}
