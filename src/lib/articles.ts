export type Article = {
  title: string;
  intro: string;
  tag: string;
  minutes: number;
  /** Set once the article exists in src/content/insights/<slug>.mdx. */
  slug?: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "what-not-to-automate",
    tag: "Guide",
    minutes: 7,
    title: "What not to automate, and where AI still needs a person",
    intro:
      "Collecting documents and sending reminders are good candidates. A risk assessment or a difficult client conversation is not.",
  },
  {
    slug: "ai-act-digital-omnibus-what-still-applies",
    tag: "Rules",
    minutes: 6,
    title: "The AI Act got lighter. Here is what still applies to your office",
    intro:
      "The strictest rules were delayed. Two duties still count for an office that only uses AI tools, and both are cheap to meet.",
  },
  {
    slug: "jagged-frontier-which-tasks-to-give-ai",
    tag: "Research",
    minutes: 6,
    title: "The jagged frontier: which tasks to give AI, and which to keep",
    intro:
      "AI made 758 consultants faster and better, until a task came along that only looked familiar.",
  },
  {
    slug: "chasing-clients-for-documents",
    tag: "Process",
    minutes: 6,
    title: "Chasing clients for documents is where peak workload starts",
    intro:
      "Fix the intake first. Then let software draft the reminders, and let a person approve them.",
  },
  {
    slug: "shadow-ai-client-data-free-chatbots",
    tag: "Rules",
    minutes: 5,
    title: "Shadow AI: when client data ends up in a free chatbot",
    intro:
      "A ban rarely works. A clear rule on what may go in, and a safe alternative, usually does.",
  },
  {
    slug: "wwft-to-amlr-10-july-2027",
    tag: "Rules",
    minutes: 6,
    title: "From Wwft to AMLR: what changes on 10 July 2027",
    intro:
      "The line for a UBO moves to 25% or more, and existing client files need a planned refresh.",
  },
  {
    slug: "microsoft-365-price-change-copilot-business",
    tag: "Tools",
    minutes: 6,
    title: "Microsoft 365 costs more. Do you also need paid Copilot?",
    intro:
      "What changed in July 2026, what is already in your licence, and three options with three different questions.",
  },
  {
    slug: "where-does-your-ai-run",
    tag: "Tools",
    minutes: 6,
    title: "Where does your AI actually run?",
    intro:
      "“Your data stays in the EU” can mean three things. Two Copilot settings decide whether it is true for you.",
  },
  {
    slug: "why-ai-saves-less-time-than-promised",
    tag: "Research",
    minutes: 6,
    title: "Why AI saves your firm less time than the headlines promise",
    intro:
      "40% faster in the lab, 2.8% of the week in real offices. Both are true, and the gap explains a lot.",
  },
  {
    slug: "what-nova-and-nba-say-about-ai",
    tag: "Rules",
    minutes: 6,
    title: "What NOvA and NBA/NOREA now say about AI",
    intro:
      "Billing, consent, checking and juniors: the Dutch guidance for lawyers, accountants and notaries side by side.",
  },
  {
    slug: "legal-ai-tools-still-hallucinate",
    tag: "Research",
    minutes: 5,
    title: "Even specialist legal AI tools get answers wrong",
    intro:
      "Paid research tools were wrong 17% to 33% of the time. What a check that works looks like.",
  },
  {
    slug: "ai-transparency-rules-chatbots-and-labels",
    tag: "Rules",
    minutes: 6,
    title: "Chatbots, labels and the 2 August 2026 transparency rules",
    intro:
      "Five questions tell you whether a chatbot, an image or a newsletter needs a label.",
  },
  {
    slug: "staff-shortage-and-work-pressure",
    tag: "Process",
    minutes: 6,
    title: "Short-staffed and stretched: what actually relieves the pressure",
    intro:
      "Work pressure feeds itself. The place to break the loop is at the start, in the workflow.",
  },
  {
    slug: "fee-pressure-and-rising-costs",
    tag: "Finance",
    minutes: 6,
    title: "Rates up, costs up, and AI makes the work faster",
    intro:
      "If a ten-hour job takes seven, who keeps the gain? That depends on how you price it.",
  },
  {
    slug: "ai-assistant-spreads-best-practice",
    tag: "Research",
    minutes: 5,
    title: "What a support desk study teaches about onboarding new staff",
    intro:
      "An assistant that learned from the best people helped the newest people most.",
  },
  {
    slug: "ai-writing-faster-drafts-more-editing",
    tag: "Research",
    minutes: 5,
    title: "AI writes faster drafts. Your team still has to edit them",
    intro:
      "Writing took 40% less time in the experiment. The work moved from drafting to judging.",
  },
  {
    tag: "Process",
    minutes: 6,
    title: "What the free AI scan actually looks at",
    intro:
      "The questions we ask in the call, and what you keep afterwards if you decide not to hire us.",
  },
  {
    tag: "Guide",
    minutes: 7,
    title: "Five admin tasks every accounting firm can hand over first",
    intro:
      "Most quick wins sit in the small jobs between the systems you already have. How to spot them in your own week.",
  },
  {
    tag: "Finance",
    minutes: 7,
    title:
      "E-invoicing is expected to become mandatory in 2030. What can you do now?",
    intro:
      "The expected dates, what changes in VAT reporting, and a few steps that pay off whatever the final law says.",
  },
  {
    tag: "Tools",
    minutes: 6,
    title: "Why we build on the software you already use",
    intro:
      "Each new tool is another login and another place where your data lives. Connecting what you pay for is usually cheaper.",
  },
  {
    tag: "Legal",
    minutes: 8,
    title: "Client intake for law firms, without the chasing",
    intro:
      "You cannot start until the ID, the UBO extract and the signed engagement letter are in. Software can do the chasing.",
  },
  {
    tag: "Finance",
    minutes: 8,
    title: "Automatic payment reminders, without souring the relationship",
    intro:
      "Nine in ten Dutch SMBs deal with late payers (Exact, 2025). A fixed schedule in your own tone solves most of it.",
  },
  {
    tag: "Legal",
    minutes: 8,
    title:
      "After intake: engagement letters and conflict checks without copy-paste",
    intro:
      "Every new matter needs a written engagement letter and a conflict check. A template and one search make both consistent.",
  },
];

/** What the site shows. Titles without a slug are ideas that are not written yet. */
export const PUBLISHED = ARTICLES.filter((a) => a.slug);

export const TAGS = [
  "All",
  "Rules",
  "Research",
  "Process",
  "Tools",
  "Finance",
  "Legal",
  "Guide",
].filter((t) => t === "All" || PUBLISHED.some((a) => a.tag === t));
