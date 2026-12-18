import { ContactForm } from "@/components/forms/contact-form";
import { FormHero } from "@/components/shared/form-hero";
import { SITE } from "@/lib/site";

const link = "text-signal hover:text-signal-hover";

export function Hero() {
  return (
    <FormHero
      title="Ask the person who builds it"
      text="A question about a service, a price or whether your idea is possible. You get an answer from Nick."
      form={<ContactForm />}
    >
      <dl className="mt-4 flex flex-col gap-5 [&_dd]:text-[19px] [&_dd]:font-semibold [&_dd]:tracking-[-0.015em] [&_dt]:text-[15px] [&_dt]:text-ink-600">
        <div>
          <dt>Email</dt>
          <dd>
            <a className={link} href="mailto:nick@assembly-engine.com">
              nick@assembly-engine.com
            </a>
          </dd>
        </div>
        <div>
          <dt>Call</dt>
          <dd>
            <a
              className={link}
              href="https://cal.com/nick-assembly-engine/30min"
            >
              Book 30 minutes in the calendar
            </a>
          </dd>
        </div>
        <div>
          <dt>Where</dt>
          <dd>Breda, the Netherlands. KVK {SITE.kvk}</dd>
        </div>
      </dl>
    </FormHero>
  );
}
