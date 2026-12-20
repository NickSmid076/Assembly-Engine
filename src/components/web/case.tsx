import { ArrowUpRight } from "lucide-react";
import { Words } from "@/components/ui/kinetic";
import { Mat } from "@/components/ui/window";
import { CaseStats, SiteShot } from "./site-shot";

export function Case() {
  return (
    <section id="case">
      <Mat tone="ink" className="flex flex-col gap-14 py-24">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.35fr]">
          <div className="flex flex-col items-start gap-6">
            <span className="text-[15px] text-on-dark-muted">
              Real work: Energielabel Breda
            </span>
            <h2 className="type-title">
              <Words>From three pages to more than twenty.</Words>
            </h2>
            <p className="text-[18px] leading-[1.55] text-on-dark-muted">
              A one-person business in Breda for energy labels and building
              inspections. The old site had three pages and no clear way to
              request anything. The new one has a page per service and per
              town, prices per home type, and a request form that fills in the
              address from the postcode.
            </p>
            <p className="text-[15px] text-on-dark-muted">
              Live since 14 October 2026. Built with WordPress and Elementor
              Pro.
            </p>
            <a
              href="https://energielabel-breda.nl"
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-signal-dark hover:text-on-dark"
            >
              Visit energielabel-breda.nl
              <ArrowUpRight aria-hidden size={16} />
            </a>
          </div>
          <SiteShot />
        </div>
        <CaseStats />
      </Mat>
    </section>
  );
}
