import Link from "next/link";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { CookieSettingsButton } from "@/components/site/cookie-consent";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { NAV, SERVICES, SITE } from "@/lib/site";

const COLUMNS = [
  {
    title: "Services",
    links: [
      ...SERVICES,
      { label: "Free AI scan", href: "/free-ai-scan" },
    ],
  },
  {
    title: "Company",
    links: [
      ...NAV.slice(1),
      { label: "Web design and branding", href: "/web-design-and-branding" },
    ],
  },
];
const LEGAL = [
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
  ["Cookies", "/cookies"],
  ["AI transparency", "/ai-transparency"],
  ["DPA template", "/dpa-template"],
];

export function Footer() {
  return (
    <footer className="dark bg-ink text-on-dark">
      <Container className="flex flex-col gap-12 pt-18 pb-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.5fr]">
          <div className="flex flex-col gap-4">
            <Logo tone="white" />
            <p className="max-w-60 text-[14px] leading-[1.55] text-on-dark-muted">
              Private AI, agents and automation for professional firms. Breda,
              working remotely.
            </p>
          </div>
          {COLUMNS.map((c) => (
            <nav
              key={c.title}
              aria-label={c.title}
              className="flex flex-col text-[15px]"
            >
              <span className="mono-label mb-1.5 text-[12px] text-on-dark-muted">
                {c.title}
              </span>
              {c.links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="inline-flex min-h-8 items-center hover:text-signal-dark max-sm:min-h-11"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          ))}
          <NewsletterForm
            id="footer-email"
            label="One practical AI note a month"
          />
        </div>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-4 border-t border-white/10 pt-6 text-[13px] text-on-dark-muted">
          <span>
            Assembly Engine, Breda. KVK {SITE.kvk}, BTW {SITE.btw}
          </span>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5">
            {LEGAL.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-6 items-center underline underline-offset-2 hover:text-on-dark max-sm:min-h-11"
              >
                {label}
              </Link>
            ))}
            <CookieSettingsButton className="inline-flex min-h-6 items-center underline underline-offset-2 hover:text-on-dark max-sm:min-h-11" />
          </nav>
        </div>
      </Container>
    </footer>
  );
}
