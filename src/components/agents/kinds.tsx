import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

const KINDS = [
  {
    name: "An automation",
    text: "For steps that are the same every time. When this happens, do that, with no judgement needed.",
    example: "A signed quote comes in: the client folder, the project and the welcome email are made",
    points: [
      "Fixed rules you can read on one page",
      "Connects the systems you already use",
    ],
  },
  {
    name: "A custom agent",
    text: "For steps that need reading. It works out what is missing, drafts the next message and asks when it is unsure.",
    example: "A client file is incomplete: the agent finds what is missing and drafts the reminder",
    points: [
      "An AI model in your own EU tenant",
      "A person approves before anything goes out",
    ],
  },
];

export function Kinds() {
  return (
    <section>
      <Container className="flex flex-col gap-14 py-28">
        <h2 className="type-title max-w-190">
          <Words>Two kinds of build. Often you need both.</Words>
        </h2>
        <div className="rvs grid gap-x-20 gap-y-14 md:grid-cols-2">
          {KINDS.map((k) => (
            <article key={k.name} className="flex flex-col gap-5">
              <h3 className="text-[length:clamp(26px,2.5vw,34px)] leading-[1.12] font-medium tracking-[-0.035em]">
                {k.name}
              </h3>
              <p className="text-[18px] leading-[1.55] text-ink-600">
                {k.text}
              </p>
              <div className="flex flex-col gap-1 rounded-lg bg-tint p-5">
                <span className="text-[15px] text-ink-600">For example</span>
                <span className="text-[18px] leading-[1.4] font-semibold tracking-[-0.01em]">
                  {k.example}
                </span>
              </div>
              <ul className="flex flex-col gap-1.5 text-[17px] leading-[1.5]">
                {k.points.map((t) => (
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
