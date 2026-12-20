import { Words } from "@/components/ui/kinetic";
import { Mat } from "@/components/ui/window";
import { SecurityStage } from "./security-stage";

export function Security() {
  return (
    <section id="security">
      <Mat className="flex flex-col gap-12 py-24">
        <div className="flex flex-col gap-6">
          <h2 className="type-title max-w-190">
            <Words>Six settings worth checking first.</Words>
          </h2>
          <p className="max-w-165 text-[18px] leading-[1.55] text-ink-700">
            A baseline check walks through your own tenant and says, per
            setting, whether it is in order. You get the list, the riskiest gap
            first.
          </p>
        </div>
        <SecurityStage />
      </Mat>
    </section>
  );
}
