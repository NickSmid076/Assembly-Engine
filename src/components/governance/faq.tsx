import { Faq as Questions } from "@/components/shared/faq";

const ITEMS = [
  [
    "Are we too small for this?",
    "If more than one person uses AI at work, you already have a policy. It is just not written down. A small firm needs one page, not a binder.",
  ],
  [
    "Is this legal advice?",
    "No. We write practical rules and a register and explain the main dates. For a legal opinion we point you to a lawyer, and the register saves them time.",
  ],
  [
    "Will you ban ChatGPT?",
    "That is your decision. Most firms end up allowing AI for public information and moving client work to a private assistant.",
  ],
  [
    "What if a client asks how we use AI?",
    "You send them the register summary. That is one of the reasons to have it.",
  ],
] as const;

export function Faq() {
  return <Questions title="Questions about governance." items={[...ITEMS]} />;
}
