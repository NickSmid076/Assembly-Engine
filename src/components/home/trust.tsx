import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { TrustStage } from "./trust-stage";

const FACTS = [
  [
    "No standing passwords",
    "Nothing of yours sits on our side waiting to be stolen.",
  ],
  [
    "Every step on record",
    "If a client or regulator asks what happened, you can show them.",
  ],
  [
    "A person decides",
    "Nothing goes to a customer without someone on your team approving it.",
  ],
];

export function Trust() {
  return (
    <section id="trust">
      <div className="p-0 sm:px-3">
        <div className="dark bg-ink text-on-dark sm:rounded-sheet">
          <Container className="flex flex-col gap-14 py-24">
            <div className="flex flex-col gap-6">
              <h2 className="type-display max-w-220">
                <Words>Nothing leaves. Not a file, not a prompt.</Words>
              </h2>
              <p className="max-w-165 text-[18px] leading-[1.55] text-on-dark-muted">
                The agent, the AI model and the logs all run inside your own
                Microsoft 365 or Azure tenant, in the EU. We hold nothing.
              </p>
            </div>
            <TrustStage />
            <ul className="rvs grid gap-8 md:grid-cols-3">
              {FACTS.map(([title, text]) => (
                <li key={title} className="flex flex-col gap-1.5">
                  <span className="text-[18px] font-semibold tracking-[-0.01em]">
                    {title}
                  </span>
                  <span className="max-w-85 text-[16px] leading-[1.5] text-on-dark-muted">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </div>
    </section>
  );
}
