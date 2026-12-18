import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { PriceRows, type PriceRow } from "./price-rows";

/** A pricing section: title, rows and one line of small print. */
export function Pricing({
  title,
  rows,
  note,
}: {
  title: string;
  rows: PriceRow[];
  note?: string;
}) {
  return (
    <section>
      <Container className="flex flex-col gap-12 py-24">
        <h2 className="type-title">
          <Words>{title}</Words>
        </h2>
        <PriceRows rows={rows} />
        {note && <p className="text-[16px] text-ink-600">{note}</p>}
      </Container>
    </section>
  );
}
