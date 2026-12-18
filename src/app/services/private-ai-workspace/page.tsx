import { Hero } from "@/components/workspace/hero";
import { Documents } from "@/components/workspace/documents";
import { Parts } from "@/components/workspace/parts";
import { Location } from "@/components/workspace/location";
import { Pricing } from "@/components/workspace/pricing";
import { Faq } from "@/components/workspace/faq";
import { Closing } from "@/components/workspace/closing";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Private AI Workspace and Document Intelligence",
  "A private assistant that answers from your own files, with the source attached, inside your own Microsoft environment.",
  "/services/private-ai-workspace",
);

export default function Page() {
  return (
    <>
      <Hero />
      <Documents />
      <Parts />
      <Location />
      <Pricing />
      <Faq />
      <Closing />
    </>
  );
}
