import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

const REST = [
  {
    title: "An AI register",
    text: "Every tool in use, who uses it, what data it may touch and what you decided.",
    cls: "bg-ink-50 lg:col-span-2",
  },
  {
    title: "A 45-minute team session",
    text: "So the rules are explained once, by a person, with room for questions.",
    cls: "bg-ink-50",
  },
  {
    title: "A short list of next steps",
    text: "For example a private assistant to replace the free chatbot, or a note for your client terms.",
    cls: "bg-tint",
  },
];

const RULES = [
  ["Allowed", "text-success", "Drafts and summaries without client names"],
  ["Private assistant only", "text-warning", "Anything from a client file"],
  ["Not allowed", "text-danger", "Personal data in a public chatbot"],
];

export function Deliverables() {
  return (
    <section>
      <Container className="flex flex-col gap-12 py-28">
        <h2 className="type-title">
          <Words>What you hold after one week.</Words>
        </h2>
        <div className="rvs grid gap-4 lg:grid-cols-[1.25fr_1fr_1fr] lg:grid-rows-2">
          <article className="group flex flex-col justify-between gap-10 overflow-clip rounded-lg bg-sky p-6 pb-0 sm:p-10 sm:pb-0 lg:row-span-2">
            <div className="flex flex-col gap-3">
              <h3 className="text-[28px] leading-[1.12] font-medium tracking-[-0.035em]">
                A one-page AI policy
              </h3>
              <p className="max-w-100 text-[17px] leading-[1.5] text-ink-700">
                What is allowed, what is not, and what to use instead. Written
                in the language your team speaks.
              </p>
            </div>
            <div className="sheet window -mb-4 flex flex-col gap-5 rounded-lg p-6 pb-12">
              <p className="flex items-baseline justify-between gap-4 text-[18px] font-semibold tracking-[-0.015em]">
                Using AI at our office
                <span className="text-[13px] font-normal text-ink-600">
                  Example
                </span>
              </p>
              {RULES.map(([verdict, tone, text]) => (
                <p key={verdict} className="text-[15px] leading-[1.45]">
                  <span className={`block font-semibold ${tone}`}>
                    {verdict}
                  </span>
                  {text}
                </p>
              ))}
            </div>
          </article>
          {REST.map((d) => (
            <article
              key={d.title}
              className={`flex min-h-60 flex-col justify-between gap-8 rounded-lg p-6 sm:p-8 ${d.cls}`}
            >
              <h3 className="text-[24px] leading-[1.15] font-medium tracking-[-0.03em]">
                {d.title}
              </h3>
              <p className="max-w-100 text-[16px] leading-[1.5] opacity-85">
                {d.text}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
