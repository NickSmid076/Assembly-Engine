import { useState } from "react";
import { useStage } from "@/lib/use-stage";

export const CHANNELS = [
  { label: "A search on Google", pkg: "Findability: SEO" },
  { label: "A question to an AI assistant", pkg: "Findability: GEO" },
  { label: "An ad", pkg: "Paid advertising" },
  { label: "Your website", pkg: "Website design and fixes" },
];

export function useHero() {
  const s = useStage();
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? (s.reduce ? 0 : Math.floor(s.sec / 5) % 4);
  return {
    ...s,
    active,
    pkg: CHANNELS[active].pkg,
    tabs: CHANNELS.map((c, i) => ({
      ...c,
      pressed: i === active,
      pick: () => setPicked(i),
    })),
  };
}
