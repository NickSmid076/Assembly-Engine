import { useState } from "react";
import type { AgentScene } from "@/lib/agent-scenes";
import { useStage } from "@/lib/use-stage";

const CYCLE = 18; // six steps, then time to approve, then start over

export function useAgentReplay(scenes: AgentScene[]) {
  const s = useStage();
  const [scene, setScene] = useState(0);
  const [t0, setT0] = useState(0);
  const [approvedRun, setApprovedRun] = useState<number | null>(null);

  const elapsed = s.sec - t0;
  const run = Math.floor(elapsed / CYCLE);
  const step = s.reduce ? 6 : Math.min(elapsed % CYCLE, 6);
  const approved = approvedRun === run;
  const cur = scenes[scene];

  return {
    ...s,
    step,
    nodes: cur.nodes.map((n, i) => {
      const on = step >= i + 1;
      const done = step > i + 1;
      let pill = on ? "working" : "waiting";
      if (done) pill = n.flag ?? `done in ${n.time}`;
      if (i === 4 && on) pill = approved ? "approved" : "needs a person";
      if (i === 5 && on) pill = approved ? cur.sent : "held until approved";
      return { sys: n.sys, label: n.label, pill };
    }),
    scenes: scenes.map((sc, i) => ({
      label: sc.tab,
      pressed: i === scene,
      pick: () => {
        setScene(i);
        setT0(s.sec);
        setApprovedRun(null);
      },
    })),
    ask: cur.ask,
    docTitle: cur.doc,
    fields: cur.fields.map((text) => ({ text, op: step >= 3 ? 1 : 0 })),
    draft: cur.draft,
    approveLabel: cur.go,
    approvedLabel: cur.ok,
    hasDraft: step >= 5,
    approved,
    approve: () => setApprovedRun(run),
  };
}
