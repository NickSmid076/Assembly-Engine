import { Words } from "@/components/ui/kinetic";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ModuleMark } from "@/components/ui/module-mark";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section>
      <Container className="flex min-h-[60dvh] flex-col items-start justify-center gap-6 py-24">
        <h1 className="type-display max-w-220">
          <Words>
            This page does not exist
            <ModuleMark />
          </Words>
        </h1>
        <p className="max-w-160 text-[19px] leading-[1.5] text-ink-600">
          The link may be old, or the address has a typo.
        </p>
        <ButtonLink href="/" size="lg">
          Go to the homepage
        </ButtonLink>
      </Container>
    </section>
  );
}
