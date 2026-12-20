import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { PACKAGES } from "./packages";

export function Packages() {
  return (
    <section id="packages">
      <Container className="flex flex-col gap-12 py-28">
        <div className="flex flex-col gap-5">
          <h2 className="type-title max-w-190">
            <Words>Four packages. Each includes the one before.</Words>
          </h2>
          <p className="max-w-160 text-[18px] leading-[1.55] text-ink-600">
            They build on each other: fix what is broken, build what is
            missing, get found, then pay for extra reach. A higher package
            contains everything in the ones below it.
          </p>
        </div>
        <div className="rvs grid gap-4 lg:grid-cols-2">
          {PACKAGES.map((p, i) => (
            <article
              key={p.name}
              className="flex flex-col items-start gap-4 rounded-lg bg-tint p-6 sm:p-10"
            >
              <span className="text-[15px] font-semibold text-signal">
                {i + 1}. {p.name}
              </span>
              <h3 className="text-[length:clamp(26px,2.5vw,34px)] leading-[1.12] font-medium tracking-[-0.035em]">
                {p.title}
              </h3>
              <p className="text-[17px] leading-[1.55] text-ink-600">
                {p.text}
              </p>
              <ul className="flex flex-col gap-1.5 text-[16px] leading-[1.5]">
                {p.points.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-auto pt-4 text-[22px] font-medium tracking-[-0.03em]">
                {p.price}
              </p>
            </article>
          ))}
        </div>
        <p className="text-[16px] text-ink-600">
          One-off prices are paid once. Findability and advertising then continue per month. You get the price in writing before any work starts.
        </p>
      </Container>
    </section>
  );
}
