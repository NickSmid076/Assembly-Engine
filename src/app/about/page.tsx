import { Hero } from "@/components/about/hero";
import { Nick } from "@/components/about/nick";
import { Promises } from "@/components/about/promises";
import { Absent } from "@/components/about/absent";
import { Faq } from "@/components/about/faq";
import { Closing } from "@/components/about/closing";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "About",
  "Who builds it, what you can hold us to, and why everything stays in your own tenant.",
  "/about",
);

export default function Page() {
  return (
    <>
      <Hero />
      <Nick />
      <Promises />
      <Absent />
      <Faq />
      <Closing />
    </>
  );
}
