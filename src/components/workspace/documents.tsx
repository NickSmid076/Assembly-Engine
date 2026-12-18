import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { Pin } from "@/components/ui/pin";
import { DocumentsStage } from "./documents-stage";

export function Documents() {
  return (
    <section id="documents">
      <Pin steps={18} vh={16}>
        <Container className="flex flex-col gap-6 py-24 graph:py-6">
          <h2 className="type-title">
            <Words>It reads the document, so nobody retypes it.</Words>
          </h2>
          <p className="max-w-165 text-[18px] leading-[1.55] text-ink-600">
            Invoices, contracts, payslips. Each one is recognised, the fields
            are read and the file lands in the right folder. What it is unsure
            about goes to a person.
          </p>
          <DocumentsStage />
        </Container>
      </Pin>
    </section>
  );
}
