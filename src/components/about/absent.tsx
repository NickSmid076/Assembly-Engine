import Link from "next/link";
import { Facts } from "@/components/shared/facts";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

const ITEMS = [
  [
    "Client logos that are not real",
    "There are none on this site yet. When they appear, they will be real firms that gave permission.",
  ],
  [
    "A black box",
    "You can read the code, the documentation and the log of every run.",
  ],
  [
    "A long contract",
    "Care is monthly. You can stop in any month and keep everything.",
  ],
  [
    "A sales team",
    "You talk to the person who builds it, from the first call to the handover.",
  ],
] as const;

export function Absent() {
  return (
    <section>
      <Container className="flex flex-col gap-12 py-28">
        <h2 className="type-title">
          <Words>What you will not find here.</Words>
        </h2>
        <Facts items={[...ITEMS]} />
        <p className="text-[16px] text-ink-600">
          Looking for web design, SEO or ads?{" "}
          <Link
            className="font-semibold text-signal underline underline-offset-4 hover:text-signal-hover"
            href="/services/web-design-and-development"
          >
            It is a service of its own
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
