import { Hero } from "@/components/scan/hero";
import { Report } from "@/components/scan/report";
import { Agenda } from "@/components/scan/agenda";
import { Scope } from "@/components/scan/scope";
import { Faq } from "@/components/scan/faq";
import { Closing } from "@/components/scan/closing";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Free AI and Data Readiness Scan",
  "A 45-minute call and a written report on where AI would save your office time, and whether your data is ready.",
  "/free-ai-scan",
);

export default function Page() {
  return (
    <>
      <Hero />
      <Report />
      <Agenda />
      <Scope />
      <Faq />
      <Closing />
    </>
  );
}
