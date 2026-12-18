import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

const ROUTES = [
  {
    href: "/free-ai-scan",
    title: "Request the free AI scan",
    text: "If your question is “where would AI help us?”, this answers it in writing.",
  },
  {
    href: "/sample-report",
    title: "Read a sample scan report",
    text: "See what you would receive. No email address needed.",
  },
  {
    href: "/services",
    title: "Compare the three services",
    text: "With prices and a demo on every page.",
  },
];

export function Shortcuts() {
  return (
    <section>
      <Container className="flex flex-col gap-12 pt-24 pb-32">
        <h2 className="type-title">
          <Words>Sometimes there is a quicker route.</Words>
        </h2>
        <div className="rvs border-b border-ink-200">
          {ROUTES.map((r) => (
            <Link
              key={r.href}
              className="group grid items-center gap-x-10 gap-y-1 border-t border-ink-200 py-7 md:grid-cols-[1.2fr_1fr_auto]"
              href={r.href}
            >
              <span className="text-[length:clamp(24px,2.5vw,34px)] leading-[1.15] font-medium tracking-[-0.035em] transition-colors group-hover:text-signal">
                {r.title}
              </span>
              <span className="text-[16px] leading-[1.5] text-ink-600">
                {r.text}
              </span>
              <ArrowRight
                aria-hidden
                size={24}
                strokeWidth={1.75}
                className="text-signal max-md:hidden"
              />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
