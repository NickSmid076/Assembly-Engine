import { Words } from "@/components/ui/kinetic";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ModuleMark } from "@/components/ui/module-mark";
import { SITE } from "@/lib/site";

export function Pending({ title }: { title: string }) {
  return (
    <section>
      <Container className="flex min-h-[60dvh] flex-col items-start justify-center gap-6 py-24">
        <h1 className="type-display max-w-220">
          <Words>
            {title}, being written
            <ModuleMark />
          </Words>
        </h1>
        <p className="max-w-160 text-[19px] leading-[1.5] text-ink-600">
          This page is not ready yet. Email{" "}
          <a
            className="text-signal underline underline-offset-2"
            href={`mailto:${SITE.email}`}
          >
            {SITE.email}
          </a>{" "}
          and you get an answer from Nick.
        </p>
        <ButtonLink href="/" size="lg" variant="outline">
          Back to the homepage
        </ButtonLink>
      </Container>
    </section>
  );
}
