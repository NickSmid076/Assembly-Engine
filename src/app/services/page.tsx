import { Hero } from "@/components/services/hero";
import { Overview } from "@/components/services/overview";
import { Compare } from "@/components/services/compare";
import { Steps } from "@/components/services/steps";
import { Rules } from "@/components/services/rules";
import { Faq } from "@/components/services/faq";
import { Closing } from "@/components/services/closing";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Services",
  "Custom agents and automation, a secured Microsoft cloud workspace, AI governance, and web design with SEO and ads. Start from the problem and see which one fits.",
  "/services",
);

export default function Page() {
  return (
    <>
      <Hero />
      <Overview />
      <Compare />
      <Steps />
      <Rules />
      <Faq />
      <Closing />
    </>
  );
}
