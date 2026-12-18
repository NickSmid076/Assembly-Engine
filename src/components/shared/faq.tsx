import { Plus } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

export function Faq({
  title,
  items,
}: {
  title: string;
  items: (readonly [question: string, answer: string])[];
}) {
  return (
    <section>
      <Container className="grid gap-x-16 gap-y-8 py-24 lg:grid-cols-[1fr_1.35fr]">
        <h2 className="type-title">
          <Words>{title}</Words>
        </h2>
        <div>
          {items.map(([q, a], i) => (
            <details
              key={q}
              open={i === 0}
              className="group border-b border-ink-200 first:border-t"
            >
              <summary className="flex min-h-16 items-center justify-between gap-6 py-4 leading-[1.3] text-[19px] font-medium tracking-[-0.015em]">
                {q}
                <Plus
                  aria-hidden
                  size={20}
                  strokeWidth={1.75}
                  className="flex-none text-ink-500 transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-150 pb-6 text-[17px] leading-[1.6] text-ink-600">
                {a}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
