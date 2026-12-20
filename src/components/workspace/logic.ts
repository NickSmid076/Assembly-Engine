import { useScrollStep } from "@/components/ui/pin";
import { useState } from "react";
import { DIM, L, useStage } from "@/lib/use-stage";

const ASKS = [
  {
    used: [0],
    question: "What is our notice period for the Veldkamp lease?",
    text: "Six months, and notice has to be given before 1 July. It is in clause 9.2 of the lease signed in 2024.",
    source: "Lease Veldkamp 2024.pdf, page 7",
  },
  {
    used: [1, 2],
    question: "How do we take on a new client with a holding structure?",
    text: "Follow procedure 4.3: ask for the group chart, identify the owners, then open the file. Step 2 needs a partner to sign off.",
    source: "Office manual, section 4.3",
  },
  {
    used: [3],
    question: "Which clients have not sent their Q4 statements yet?",
    text: "Three: files 0388, 0412 and 0431. I can prepare the reminders for you to approve.",
    source: "Year-end tracker.xlsx",
  },
];
const FILES = [
  "Lease Veldkamp 2024.pdf",
  "Office manual",
  "Onboarding checklist",
  "Year-end tracker.xlsx",
  "HR folder",
];

export function useHero() {
  const s = useStage();
  const active = Math.floor(s.sec / 8) % 3;
  const phase = s.reduce ? 7 : s.sec % 8;
  const { used, question, ...answer } = ASKS[active];
  return {
    ...s,
    question,
    answer: phase >= 3 ? answer : null,
    chatStatus:
      phase < 1
        ? "question received"
        : phase < 3
          ? `reading ${used.length} ${used.length > 1 ? "files" : "file"} inside your tenant`
          : "answered, source attached",
    docs: FILES.map((name, i) => {
      const locked = i === 4;
      const inUse = used.includes(i) && phase >= 1;
      return {
        name,
        border: inUse ? L.green : L.line,
        tone: locked ? L.red : inUse ? L.green : L.muted,
        state: locked
          ? "no access"
          : inUse
            ? phase < 3
              ? "reading"
              : "used"
            : "available",
      };
    }),
  };
}

/** The last row of each document is the one the model is unsure about. */
const DOCS: { type: string; filed: string; rows: [string, string][] }[] = [
  {
    type: "Purchase invoice",
    filed: "Clients / 0388 / Purchase invoices / 2026",
    rows: [
      ["Supplier", "Veldkamp BV"],
      ["Invoice number", "2026-1184"],
      ["Amount excluding VAT", "€1,061.57"],
      ["VAT, 21%", "€222.93"],
      ["Ledger account", "4400 or 4410, please check"],
    ],
  },
  {
    type: "Lease contract",
    filed: "Clients / 0412 / Contracts / Leases",
    rows: [
      ["Parties", "Veldkamp BV and De Wit Bouw BV"],
      ["Start date", "1 January 2024"],
      ["Term", "5 years"],
      ["Notice period", "6 months"],
      ["Rent increase", "clause unclear, please check"],
    ],
  },
  {
    type: "Payslip",
    filed: "Clients / 0421 / Payroll / 2026-12",
    rows: [
      ["Document type", "Payslip"],
      ["Period", "December 2026"],
      ["Employee", "File 0421-07"],
      ["Signed off by employer", "Yes"],
      ["Client", "0412 or 0421, please check"],
    ],
  },
];

export function useDocuments() {
  const s = useStage();
  const step = useScrollStep();
  const [choice, setChoice] = useState<{
    doc: number;
    at: number;
    step: number | null;
  }>();
  // A click holds until the visitor scrolls on. Pinned, every step reads one field.
  const picked = choice?.step === step ? choice : undefined;
  const active =
    picked?.doc ?? Math.floor(step === null ? s.sec / 8 : step / 6) % 3;
  const phase = s.reduce
    ? 7
    : picked
      ? Math.min(s.sec - picked.at, 7)
      : step === null
        ? s.sec % 8
        : (step % 6) + 1;
  const doc = DOCS[active];
  return {
    ...s,
    diTabs: DOCS.map((d, i) => ({
      label: d.type,
      pressed: i === active,
      pick: () => setChoice({ doc: i, at: s.sec, step }),
    })),
    diTitle: doc.type,
    diRows: doc.rows.map(([label, value], i) => {
      const on = phase >= i + 1;
      const unsure = on && i === 4;
      return {
        label,
        value: on ? value : "reading",
        color: !on ? L.muted : unsure ? L.amber : L.text,
        border: unsure ? L.amber : L.line,
        op: on ? 1 : DIM.light,
      };
    }),
    diFiled: doc.filed,
    diFiledOp: phase >= 6 ? 1 : 0,
  };
}

const CHECKS: [name: string, state: string, ok: boolean][] = [
  ["A second step at sign-in, for everyone", "on for 14 of 14 accounts", true],
  ["Old sign-in methods without it", "still allowed, switch off", false],
  ["Administrator accounts", "2, separate from daily accounts", true],
  ["Laptops and phones with company data", "2 of 16 are not managed", false],
  ["Links shared outside the firm", "expire after 30 days", true],
  ["Backup of mail and files", "restore tested this month", true],
];

export function useSecurity() {
  const s = useStage();
  const done = s.reduce ? 6 : s.sec % 10;
  const seen = CHECKS.slice(0, done);
  const gaps = seen.filter((c) => !c[2]).length;
  return {
    ...s,
    inOrder: seen.length - gaps,
    summary:
      done < 6
        ? `Checking setting ${done + 1} of 6.`
        : "Two gaps to close, and both are a change of settings, not a purchase.",
    checks: CHECKS.map(([name, state, ok], i) => ({
      name,
      state: i < done ? state : i === done ? "checking" : "not checked yet",
      tone: (i >= done ? "wait" : ok ? "ok" : "fix") as "ok" | "fix" | "wait",
    })),
  };
}
