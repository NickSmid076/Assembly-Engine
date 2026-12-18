import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { Polder } from "@/components/ui/polder";

const TITLE =
  "inline-flex items-center gap-2 text-[24px] leading-[1.2] font-medium tracking-[-0.03em]";
const TEXT = "max-w-90 text-[16px] leading-[1.5] text-ink-600";

export function Proof() {
  return (
    <section>
      <Container className="flex flex-col gap-12 py-24">
        <h2 className="type-title max-w-190">
          <Words>Don’t take our word for it. Check the work.</Words>
        </h2>
        <div className="rvs grid gap-4 md:grid-cols-[1.5fr_1fr] md:grid-rows-2">
          <Link
            href="/sample-report"
            className="group relative flex min-h-105 flex-col gap-2 overflow-clip rounded-lg bg-tint p-7 md:row-span-2"
          >
            <span className={TITLE}>
              Read a sample scan report
              <ArrowRight aria-hidden size={20} />
            </span>
            <span className={TEXT}>
              Exactly what you receive after the free scan, anonymised.
            </span>
            <span
              aria-hidden="true"
              className="sheet absolute top-44 right-7 left-7 flex flex-col gap-4 rounded-t-md bg-white p-7 pb-16 shadow-stage sm:left-[22%]"
            >
              <span className="text-[22px] leading-[1.15] font-semibold tracking-[-0.025em]">
                AI and Data Readiness Scan
              </span>
              <span className="text-[14px] text-ink-600">
                Lindehof Administratie, 14 staff. A fictional firm.
              </span>
              <span className="border-t border-ink-100 pt-4 text-[17px] leading-[1.5]">
                Two tasks are worth handing over now. A third needs tidier
                folders first.
              </span>
              <span className="flex justify-between gap-4 border-t border-ink-100 pt-4 text-[15px]">
                Chasing missing documents
                <span className="font-medium text-success">start here</span>
              </span>
              <span className="flex justify-between gap-4 border-t border-ink-100 pt-4 text-[15px]">
                Coding purchase invoices
                <span className="font-medium text-success">ready</span>
              </span>
              <span className="flex justify-between gap-4 border-t border-ink-100 pt-4 text-[15px]">
                Answering from client files
                <span className="font-medium text-warning">folders first</span>
              </span>
            </span>
          </Link>
          <a
            href="#demo"
            className="group relative isolate flex min-h-60 flex-col justify-start gap-2 overflow-clip rounded-lg border border-ink-100 p-7"
          >
            <Polder
              className="inset-x-0 top-[42%] bottom-0 -z-10"
              land={64}
              millAt={0.24}
              fade={0.5}
            />
            <span className={TITLE}>
              Watch the demo agent
              <ArrowRight aria-hidden size={20} />
            </span>
            <span className={TEXT}>
              A run on fictional client files, step by step.
            </span>
          </a>
          <a
            href="#prices"
            className="group flex min-h-60 flex-col justify-between gap-6 rounded-lg border border-ink-100 p-7"
          >
            <span className="flex flex-col gap-2">
              <span className={TITLE}>
                See the prices
                <ArrowRight aria-hidden size={20} />
              </span>
              <span className={TEXT}>
                Fixed prices on every service page, before you talk to anyone.
              </span>
            </span>
            <span className="type-display">€500</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
