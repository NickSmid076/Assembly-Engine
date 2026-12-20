import { Faq as Questions } from "@/components/shared/faq";

const ITEMS = [
  [
    "Can you work with my existing website?",
    "Yes. Often a set of fixes and a better structure is enough. You hear that plainly before you pay for a new site.",
  ],
  [
    "Which platform do you build on?",
    "The design comes first, then the platform: Next.js when speed comes first, or WordPress with Elementor Pro if you want to edit pages yourself. Both are in your name.",
  ],
  [
    "What is GEO?",
    "Generative engine optimisation: making sure AI assistants such as ChatGPT, Gemini and Copilot can read your site and have a reason to name your firm. It builds on SEO: clear answers, structured data and a fast site.",
  ],
  [
    "Can you guarantee a top position or a number of enquiries?",
    "No, and nobody honestly can. You get a monthly report of what was done and what moved.",
  ],
  [
    "Who pays the ad budget?",
    "You do, directly to Google or the social platform, from your own account. The account and its data stay yours.",
  ],
  [
    "What does it cost?",
    "Each package includes the ones before it. Website fixes cost up to €50 once, and a new website €250 once. Findability is €350 once and then €250 a month. Advertising is €500 once and then €350 a month, excluding the ad budget.",
  ],
] as const;

export function Faq() {
  return <Questions title="Questions about websites." items={[...ITEMS]} />;
}
