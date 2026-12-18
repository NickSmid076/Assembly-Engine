import { Words } from "@/components/ui/kinetic";
import { Mat } from "@/components/ui/window";
import { CompareStage } from "./compare-stage";

export function Compare() {
  return (
    <section id="compare">
      <Mat tone="ink" className="flex flex-col gap-14 py-24">
        <div className="flex flex-col gap-6">
          <h2 className="type-display max-w-220">
            <Words>Not sure which one? Start from the problem.</Words>
          </h2>
          <p className="max-w-160 text-[18px] leading-[1.55] text-on-dark-muted">
            Pick the sentence you hear most at the office.
          </p>
        </div>
        <CompareStage />
      </Mat>
    </section>
  );
}
