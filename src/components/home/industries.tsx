import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

const cls =
  "underline decoration-ink-300 decoration-1 underline-offset-[0.16em] transition-colors hover:text-signal hover:decoration-signal";

/** One sentence that doubles as the list of industry pages. */
export function Industries() {
  return (
    <section id="industries">
      <Container className="flex flex-col gap-8 pt-8 pb-28">
        <h2 className="text-[17px] text-ink-600">
          <Words>Built for firms that run on documents</Words>
        </h2>
        <p className="max-w-280 text-[length:clamp(28px,4vw,54px)] leading-[1.18] font-medium tracking-[-0.04em] text-balance">
          <Link className={cls} href="/industries/accounting-and-tax">
            Accounting and tax
          </Link>
          ,{" "}
          <Link className={cls} href="/industries/professional-services">
            professional services
          </Link>
          ,{" "}
          <Link className={cls} href="/industries/healthcare">
            healthcare
          </Link>
          ,{" "}
          <Link className={cls} href="/industries/legal-and-notary">
            legal and notary
          </Link>{" "}
          and{" "}
          <Link className={cls} href="/industries/b2b-software">
            B2B software
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
