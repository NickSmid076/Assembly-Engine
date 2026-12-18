import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Words } from "@/components/ui/kinetic";
import { Mat } from "@/components/ui/window";
import { NewsletterStage } from "./newsletter-stage";

export function Newsletter() {
  return (
    <section id="newsletter" className="pb-3">
      <Mat
        tone="ink"
        className="grid items-center gap-x-20 gap-y-14 py-28 lg:grid-cols-2"
      >
        <div className="flex flex-col gap-6">
          <h2 className="type-display">
            <Words>One practical note a month.</Words>
          </h2>
          <p className="max-w-120 text-[18px] leading-[1.55] text-on-dark-muted">
            One idea you can use at the office that week. Written by Nick, sent
            on the first Tuesday.
          </p>
          <NewsletterForm id="insights-email" label="Work email" />
        </div>
        <NewsletterStage />
      </Mat>
    </section>
  );
}
