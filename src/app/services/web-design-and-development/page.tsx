import { Hero } from "@/components/web/hero";
import { Packages } from "@/components/web/packages-section";
import { Case } from "@/components/web/case";
import { Rules } from "@/components/web/rules";
import { Faq } from "@/components/web/faq";
import { Closing } from "@/components/web/closing";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Web Design and Development",
  "Website fixes, new websites, findability on Google and in AI answers, and Google and social ads. Four packages, each at a price agreed up front.",
  "/services/web-design-and-development",
);

export default function Page() {
  return (
    <>
      <Hero />
      <Packages />
      <Case />
      <Rules />
      <Faq />
      <Closing />
    </>
  );
}
