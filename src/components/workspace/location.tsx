import { Facts } from "@/components/shared/facts";
import { MoreLink } from "@/components/shared/more-link";
import { Words } from "@/components/ui/kinetic";
import { Mat } from "@/components/ui/window";

const FACTS = [
  [
    "Your permissions stay in force",
    "A trainee does not suddenly see the partner folder. The assistant follows the access each person already has.",
  ],
  [
    "The model runs in the EU",
    "Deployed in your own Azure. Your documents are not used to train a public model.",
  ],
  [
    "Every question is logged",
    "You can see who asked what, and which files were read to answer it.",
  ],
] as const;

export function Location() {
  return (
    <section>
      <Mat tone="ink" className="flex flex-col gap-16 py-28">
        <div className="flex flex-col items-start gap-6">
          <h2 className="type-display max-w-220">
            <Words>Where your files are while this runs.</Words>
          </h2>
          <p className="max-w-165 text-[18px] leading-[1.55] text-on-dark-muted">
            Exactly where they are today. The assistant comes to the documents,
            inside your own Microsoft 365 or Azure tenant. Nothing is copied to
            us or to a public AI service.
          </p>
          <MoreLink
            href="/#trust"
            className="text-signal-dark hover:text-on-dark"
          >
            How we handle data
          </MoreLink>
        </div>
        <Facts items={[...FACTS]} className="md:grid-cols-3" />
      </Mat>
    </section>
  );
}
