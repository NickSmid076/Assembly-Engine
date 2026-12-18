import { Facts } from "@/components/shared/facts";
import { MoreLink } from "@/components/shared/more-link";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

const FACTS = [
  [
    "Nothing goes out without approval",
    "A colleague reads every reminder and booking before it leaves.",
  ],
  [
    "Every step is on record",
    "You can show a client or a reviewer what happened and when.",
  ],
  [
    "We have no standing access",
    "You open the door for maintenance, and it closes by itself.",
  ],
] as const;

export function Files() {
  return (
    <section>
      <Container className="grid gap-x-20 gap-y-12 py-28 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col items-start gap-6">
          <h2 className="type-title">
            <Words>Client files never leave your firm.</Words>
          </h2>
          <p className="max-w-140 text-[18px] leading-[1.55] text-ink-600">
            Your clients trust you with their finances, and you answer for that
            trust. So everything runs inside your own Microsoft 365 or Azure
            tenant, in the EU. We hold no client data.
          </p>
          <MoreLink href="/#trust">How we handle data</MoreLink>
        </div>
        <Facts items={[...FACTS]} className="gap-y-8 md:grid-cols-1" />
      </Container>
    </section>
  );
}
