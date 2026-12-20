export const SITE = {
  name: "Assembly Engine",
  url: "https://www.assembly-engine.com",
  email: "nick@assembly-engine.com",
  calUrl: "https://cal.com/nick-assembly-engine/30min",
  gaId: "G-XPNXBFKZ2T",
  kvk: "86577182",
  btw: "NL003978877B58",
};

export const SERVICES = [
  {
    label: "Custom Agents and Automation",
    href: "/services/custom-agents-and-automation",
    text: "Agents and automations built around your own work",
  },
  {
    label: "Microsoft Cloud and Security",
    href: "/services/microsoft-cloud-and-security",
    text: "A custom Microsoft 365 and Azure workspace, secured",
  },
  {
    label: "AI Governance",
    href: "/services/ai-governance",
    text: "An AI policy, a tool register and the EU AI Act",
  },
  {
    label: "Web Design and Development",
    href: "/services/web-design-and-development",
    text: "Websites, SEO, AI findability and ads",
  },
];

export const INDUSTRIES = [
  { label: "Accounting and tax", href: "/industries/accounting-and-tax" },
  { label: "Professional services", href: "/industries/professional-services" },
  { label: "Healthcare", href: "/industries/healthcare" },
  { label: "Legal and notary", href: "/industries/legal-and-notary" },
  { label: "B2B software", href: "/industries/b2b-software" },
];

type NavLink = { label: string; href: string; text?: string };
/** Items with `items` open a dropdown. `href` is where the footer links to. */
export const NAV: (NavLink & { match: string; items?: NavLink[] })[] = [
  {
    label: "Services",
    href: "/services",
    match: "/services",
    items: [...SERVICES, { label: "All services", href: "/services" }],
  },
  {
    label: "Industries",
    href: "/industries/accounting-and-tax",
    match: "/industries",
    items: INDUSTRIES,
  },
  { label: "Insights", href: "/insights", match: "/insights" },
  { label: "About", href: "/about", match: "/about" },
  { label: "Contact", href: "/contact", match: "/contact" },
];

/** Linked from the site but not designed or written yet. Served with noindex. */
export const PENDING: Record<string, string> = {
  "sample-report": "Sample scan report",
  terms: "Terms",
  "ai-transparency": "AI transparency",
  "dpa-template": "DPA template",
};
export const pageMeta = (title: string, description: string, path: string) => ({
  title,
  description,
  alternates: { canonical: path },
  // Next replaces the parent openGraph object instead of merging it, so repeat the shared parts.
  openGraph: {
    title,
    description,
    url: path,
    siteName: SITE.name,
    locale: "en_GB",
    type: "website" as const,
    images: "/opengraph-image.png",
  },
});
