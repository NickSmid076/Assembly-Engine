import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Words } from "@/components/ui/kinetic";
import { Mat } from "@/components/ui/window";
import { PACKAGES, WEB } from "@/components/web/packages";
import { CaseStats, SiteShot } from "@/components/web/site-shot";

/** The second theme of the homepage: websites, findability and ads, shown with real work. */
export function Web() {
  return (
    <section id="web">
      <Mat className="flex flex-col gap-14 py-24">
        <div className="flex flex-col gap-6">
          <h2 className="type-display max-w-240">
            <Words>And a website that brings the work in.</Words>
          </h2>
          <p className="max-w-165 text-[18px] leading-[1.55] text-ink-700">
            Less routine work is half of it. The other half is being found and
            chosen: on Google, in AI answers and through ads. Four packages,
            built by the same person.
          </p>
        </div>
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.35fr]">
          <ol className="rvs border-b border-ink/20">
            {PACKAGES.map((p, i) => (
              <li key={p.name} className="border-t border-ink/20">
                <Link
                  href={`${WEB}#packages`}
                  className="group flex items-baseline gap-5 py-5"
                >
                  <span className="text-[15px] font-semibold text-signal">
                    {i + 1}
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="text-[22px] leading-[1.2] font-medium tracking-[-0.025em] transition-colors group-hover:text-signal">
                      {p.name}
                    </span>
                    <span className="text-[16px] leading-[1.5] text-ink-700">
                      {p.short}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-4">
            <SiteShot />
            <p className="text-[14px] text-ink-700">
              Real work: energielabel-breda.nl, live since 14 October 2026.
            </p>
          </div>
        </div>
        <CaseStats />
        <div className="flex flex-wrap gap-3">
          <ButtonLink size="lg" href={WEB}>
            Web design and development
            <ArrowRight aria-hidden size={18} />
          </ButtonLink>
          <ButtonLink variant="outline" size="lg" href="/contact">
            Talk about your website
          </ButtonLink>
        </div>
      </Mat>
    </section>
  );
}
