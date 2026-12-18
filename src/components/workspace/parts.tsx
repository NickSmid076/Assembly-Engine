import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

const PARTS = [
  {
    name: "Private AI Workspace",
    text: "For questions your team now answers by searching folders or asking the colleague who has been there longest.",
    starter: "One source, up to 50 documents, up to 10 people",
    points: [
      "Works in Teams or in the browser",
      "Says so when it cannot find a source",
    ],
  },
  {
    name: "Document Intelligence",
    text: "For documents that come in every day and are now opened, read, renamed and filed by hand.",
    starter: "One document type, tested on 25 of your own samples",
    points: [
      "Keeps your own folder structure and naming",
      "A weekly check on how many it got right",
    ],
  },
];

export function Parts() {
  return (
    <section>
      <Container className="flex flex-col gap-14 py-28">
        <h2 className="type-title">
          <Words>Two parts. Start with either.</Words>
        </h2>
        <div className="rvs grid gap-x-20 gap-y-14 md:grid-cols-2">
          {PARTS.map((p) => (
            <article key={p.name} className="flex flex-col gap-5">
              <h3 className="text-[length:clamp(26px,2.5vw,34px)] leading-[1.12] font-medium tracking-[-0.035em]">
                {p.name}
              </h3>
              <p className="text-[18px] leading-[1.55] text-ink-600">
                {p.text}
              </p>
              <div className="flex flex-col gap-1 rounded-lg bg-tint p-5">
                <span className="text-[15px] text-ink-600">The starter</span>
                <span className="text-[18px] leading-[1.4] font-semibold tracking-[-0.01em]">
                  {p.starter}
                </span>
              </div>
              <ul className="flex flex-col gap-1.5 text-[17px] leading-[1.5]">
                {p.points.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
