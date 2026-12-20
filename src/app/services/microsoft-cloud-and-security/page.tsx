import { Hero } from "@/components/workspace/hero";
import { Documents } from "@/components/workspace/documents";
import { Parts } from "@/components/workspace/parts";
import { Security } from "@/components/workspace/security";
import { Location } from "@/components/workspace/location";
import { Pricing } from "@/components/workspace/pricing";
import { Faq } from "@/components/workspace/faq";
import { Closing } from "@/components/workspace/closing";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Microsoft Cloud and Security",
  "A custom Microsoft 365 and Azure workspace: a private assistant for your files, cloud infrastructure set up properly, and the security settings checked.",
  "/services/microsoft-cloud-and-security",
);

export default function Page() {
  return (
    <>
      <Hero />
      <Documents />
      <Parts />
      <Security />
      <Location />
      <Pricing />
      <Faq />
      <Closing />
    </>
  );
}
