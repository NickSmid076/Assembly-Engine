import { ScanForm } from "@/components/forms/scan-form";
import { FormHero } from "@/components/shared/form-hero";
import { MoreLink } from "@/components/shared/more-link";

export function Hero() {
  return (
    <FormHero
      title="Find out where AI would save you time"
      text="A 45-minute call and a written report about your own office. Free, and yours to keep whatever you decide."
      form={<ScanForm />}
    >
      <MoreLink href="/sample-report">
        Rather read a sample report first
      </MoreLink>
    </FormHero>
  );
}
