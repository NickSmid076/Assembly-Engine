import { useScrollStep } from "@/components/ui/pin";
import { useState } from "react";
import { L, edgeLight, pill, useStage } from "@/lib/use-stage";

const ITEMS: [string, number, string][] = [
  [
    "“Three clients still owe us their bank statements.”",
    0,
    "Reminders drafted, waiting for approval",
  ],
  [
    "“Where is the notice period in this lease?”",
    1,
    "Answered, with the page it came from",
  ],
  [
    "“Can I paste this payroll file into ChatGPT?”",
    2,
    "The policy says no, and offers the private assistant",
  ],
  [
    "“40 purchase invoices need coding by Friday.”",
    0,
    "38 coded, 2 flagged for a colleague",
  ],
  [
    "“What did we agree with this client last year?”",
    1,
    "Found in the 2025 engagement letter",
  ],
  [
    "“Which AI tools are we even using?”",
    2,
    "Register made: 6 tools, 1 to replace",
  ],
  [
    "“Nobody finds us on Google.”",
    3,
    "A page per service and per town, now found for both",
  ],
  [
    "“ChatGPT recommends our competitor.”",
    3,
    "Pages rewritten so AI assistants can quote them",
  ],
];
const TILES = [
  ["Custom Agents and Automation", "Does the routine steps of a task"],
  ["Microsoft Cloud and Security", "Your files answered, your tenant locked"],
  ["AI Governance", "Clear rules for using AI"],
  ["Web Design and Development", "Gets your firm found and chosen"],
];

export function useHero() {
  const s = useStage();
  const [text, target, result] = ITEMS[Math.floor(s.sec / 3) % ITEMS.length];
  const phase = s.reduce ? 2 : s.sec % 3;
  const hit = TILES.map((_, i) => i === target && phase >= 1);
  return {
    ...s,
    itemText: text,
    ein: edgeLight(phase === 0),
    din: s.dot(phase === 0),
    eo: hit.map(edgeLight),
    dots: hit.map(s.dot),
    tiles: TILES.map(([label, sub], i) => ({
      label,
      sub: hit[i] ? result : sub,
      border: hit[i] ? L.green : L.line,
      subColor: hit[i] ? L.text : L.muted,
      top: 88 * i,
    })),
  };
}

const AGENTS = "/services/custom-agents-and-automation";
const WORKSPACE = "/services/microsoft-cloud-and-security";
const GOVERNANCE = "/services/ai-governance";
const WEB = "/services/web-design-and-development";
const PROBLEMS: [string, string, string, string][] = [
  [
    "We spend hours chasing missing documents",
    "Custom Agents and Automation",
    "An agent sees what is missing per client, drafts the reminders and tracks what came in. Your team approves each one.",
    AGENTS,
  ],
  [
    "Invoices are typed over by hand",
    "Custom Agents and Automation",
    "An agent reads each invoice, proposes the coding and prepares the booking. A colleague checks the ones it is unsure about.",
    AGENTS,
  ],
  [
    "Nobody can find what we agreed with a client",
    "Microsoft Cloud and Security",
    "A private assistant searches your own files and answers with the page it came from.",
    WORKSPACE,
  ],
  [
    "Incoming documents are named and filed by hand",
    "Document Intelligence",
    "Each document is recognised, read and filed in the right client folder. Unclear ones go to a person.",
    WORKSPACE,
  ],
  [
    "Staff paste client data into ChatGPT",
    "AI Governance",
    "A one-page policy says what is allowed, and a private assistant gives people a safe alternative.",
    GOVERNANCE,
  ],
  [
    "A client asked how we use AI",
    "AI Governance",
    "A register of the tools you use and what each may touch, ready to show when someone asks.",
    GOVERNANCE,
  ],
  [
    "Nobody finds us on Google",
    "Findability: SEO and GEO",
    "A page per service and per town, technical SEO and structured data, so Google and AI assistants both know what you do.",
    WEB,
  ],
  [
    "Our website looks dated and the form is broken",
    "Website fixes",
    "A list of what is wrong, a fixed price, and the fixes made on the site you already have. A new site only if it is needed.",
    WEB,
  ],
];

export function useCompare() {
  const s = useStage();
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? (s.reduce ? 0 : Math.floor(s.sec / 4) % PROBLEMS.length);
  const [, prService, prWhy, prHref] = PROBLEMS[active];
  return {
    ...s,
    prService,
    prWhy,
    prHref,
    prPrice: prHref === WEB ? "Packages from €50 to €500" : "Starter from €500",
    probs: PROBLEMS.map(([label], i) => {
      const on = i === active;
      return {
        label: `“${label}”`,
        ...pill(on, "dark"),
        pick: () => setPicked(i),
      };
    }),
  };
}

export const STEPS = [
  {
    price: "Free",
    when: "45 minutes",
    name: "AI and Data Readiness Scan",
    text: "One call and a short written report: where AI saves time at your firm, and whether your data is ready.",
  },
  {
    price: "€500",
    when: "to start, 1 to 3 weeks",
    name: "Starter",
    text: "One task, one document type or one policy, working in your own environment.",
  },
  {
    price: "Fixed",
    when: "price in writing, 4 to 12 weeks",
    name: "Full build",
    text: "The complete workflow, tested with your team, documented and handed over.",
  },
  {
    price: "Monthly",
    when: "after go-live",
    name: "Care and Run",
    text: "Monitoring, updates and small improvements, so it keeps working as your firm changes.",
  },
];

export function useSteps() {
  const s = useStage();
  return { ...s, active: useScrollStep() ?? Math.floor(s.sec / 3) % 4 };
}
