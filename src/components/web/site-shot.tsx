import Image from "next/image";
import { cn } from "@/lib/cn";

/** The live homepage of energielabel-breda.nl in a browser frame, with the phone view over its corner. */
export function SiteShot({ className }: { className?: string }) {
  return (
    <figure className={cn("relative text-ink sm:pb-10", className)}>
      <div className="window overflow-clip rounded-lg">
        <div className="flex min-h-10 items-center gap-3 border-b border-ink-100 px-4">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-ink-200" />
            <span className="size-2.5 rounded-full bg-ink-200" />
            <span className="size-2.5 rounded-full bg-ink-200" />
          </span>
          <span className="text-[13px] text-ink-600">energielabel-breda.nl</span>
        </div>
        <Image
          src="/work/energielabel-breda-desktop.jpg"
          alt="Homepage of energielabel-breda.nl on a desktop screen"
          width={2400}
          height={1391}
          sizes="(min-width: 1024px) 720px, 100vw"
          className="w-full"
        />
      </div>
      <div className="window absolute right-4 bottom-0 w-[21%] overflow-clip rounded-[22px] border-[5px] border-ink max-sm:hidden sm:right-8">
        <Image
          src="/work/energielabel-breda-phone.jpg"
          alt="The same homepage on a phone"
          width={780}
          height={1688}
          sizes="160px"
          className="aspect-[9/17] w-full object-cover object-top"
        />
      </div>
    </figure>
  );
}

const STATS = [
  ["3 → 20+", "pages"],
  ["100", "performance, desktop"],
  ["92", "performance, mobile"],
  ["100", "SEO score"],
];

/** Measured results of the Energielabel Breda site, with where the numbers come from. */
export function CaseStats() {
  return (
    <div className="flex flex-col gap-5">
      <dl className="rvs grid grid-cols-2 gap-x-10 gap-y-8 lg:grid-cols-4">
        {STATS.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse gap-1.5">
            <dt className="text-[16px] text-ink-700 in-[.dark]:text-on-dark-muted">
              {label}
            </dt>
            <dd className="text-[length:clamp(36px,4vw,56px)] leading-none font-medium tracking-[-0.045em]">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-[13px] text-ink-700 in-[.dark]:text-on-dark-muted">
        Scores: Google PageSpeed Insights, homepage, 15 October 2026. Pages:
        the old sitemap of April 2026 against the new site.
      </p>
    </div>
  );
}
