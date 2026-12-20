import { Hero } from "@/components/home/hero";
import { Questions } from "@/components/home/questions";
import { Numbers } from "@/components/home/numbers";
import { Web } from "@/components/home/web";
import { Services } from "@/components/home/services";
import { Trust } from "@/components/home/trust";
import { Process } from "@/components/home/process";
import { Industries } from "@/components/home/industries";
import { Proof } from "@/components/home/proof";
import { Faq } from "@/components/home/faq";
import { Closing } from "@/components/home/closing";

export const metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <>
      <Hero />
      <Questions />
      <Numbers />
      <Web />
      <Services />
      <Trust />
      <Process />
      <Industries />
      <Proof />
      <Faq />
      <Closing />
    </>
  );
}
