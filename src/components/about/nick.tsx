import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { SITE } from "@/lib/site";

const FACTS = [
  [
    "Based in Breda, working remotely",
    "Happy to meet in person in and around Breda.",
  ],
  ["Registered at the KVK", `Eenmanszaak, KVK ${SITE.kvk}.`],
  ["Studying at Avans", "Third-year International Business student."],
];

export function Nick() {
  return (
    <section id="nick">
      <Container className="grid items-start gap-x-20 gap-y-12 py-28 lg:grid-cols-[1fr_1.35fr]">
        <Image
          src="/nick-smid-canal.webp"
          alt="Nick Smid in a leather jacket, leaning on a bridge over a canal in Amsterdam"
          width={900}
          height={1125}
          sizes="(min-width: 500px) 440px, 100vw"
          className="aspect-[4/5] w-full max-w-110 rounded-lg lg:sticky lg:top-24"
        />
        <div className="flex flex-col gap-8">
          <h2 className="type-title">
            <Words>
              Hello, I am Nick. I answer the phone and write the code.
            </Words>
          </h2>
          <div className="flex max-w-150 flex-col gap-5 text-[19px] leading-[1.6] text-ink-700">
            <p>
              I build AI agents, private assistants and plain automation for
              firms that run on documents. Before that I built websites and
              brand identities for small businesses in Brabant, which is where I
              learned that most office problems are small, repeated and fixable.
            </p>
            <p>
              I run Assembly Engine alongside my International Business degree
              at Avans University of Applied Sciences in Breda. I say that
              openly, because you would find out anyway, and because the way I
              work is designed around it.
            </p>
          </div>
          <dl className="rvs mt-4 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {FACTS.map(([title, text]) => (
              <div key={title} className="flex flex-col gap-1">
                <dt className="text-[18px] font-semibold tracking-[-0.015em]">
                  {title}
                </dt>
                <dd className="text-[16px] leading-[1.5] text-ink-600">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
