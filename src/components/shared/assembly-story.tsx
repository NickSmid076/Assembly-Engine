import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

export type Chapter = {
  question: string;
  answer: string;
  card: {
    head: string;
    text?: string;
    rows?: [label: string, value: string][];
    stamp: string;
  };
};

const PAPERS = [
  "scan_014.pdf",
  "RE: RE: form",
  "IMG_2291.jpg",
  "(no subject)",
  "final_v3.docx",
  "payslip.pdf",
  "FW: urgent",
  "statement (2)",
  "untitled.xlsx",
  "IMG_2292.jpg",
  "contract old",
  "ask Femke?",
];
const COLS = 4;
const W = 22; // one paper, in cqw: four columns and three rows tile the finished card
const H = 24;

/** Repeatable "random" number from 0 to 1, so server and client agree. */
const rnd = (seed: number) => {
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
const pct = (n: number) => `${Math.max(0, Math.min(100, n)).toFixed(2)}%`;

function css(id: string, n: number) {
  const L = 100 / n;
  let out = "";
  PAPERS.forEach((_, p) => {
    const stops: string[] = [];
    for (let c = 0; c < n; c++) {
      const r = (k: number) => rnd(p * 7 + c * 31 + k + 1);
      const angle = (p / PAPERS.length) * Math.PI * 2 + r(0);
      const x = Math.cos(angle) * (34 + r(1) * 20);
      const y = Math.sin(angle) * (28 + r(2) * 18);
      const loose = (f: number) =>
        `transform:translate(${(x * f).toFixed(1)}cqw,${(y * f).toFixed(1)}cqw) rotate(${((r(3) - 0.5) * 70 * f).toFixed(0)}deg) scale(${(0.75 + r(4) * 0.4).toFixed(2)})`;
      const cell = (p * 5 + c * 7) % PAPERS.length;
      const placed = `transform:translate(${((cell % COLS) - 1.5) * W}cqw,${(Math.floor(cell / COLS) - 1) * H}cqw)`;
      const s = c * L;
      const lag = p * 0.008;
      stops.push(
        `${pct(s)}{${loose(1)};animation-timing-function:linear}`,
        `${pct(s + (0.1 + lag) * L)}{${loose(0.92)};animation-timing-function:cubic-bezier(.6,0,.2,1)}`,
        `${pct(s + (0.32 + lag) * L)}{${placed}}`,
        `${pct(c === n - 1 ? 100 : s + 0.86 * L)}{${placed};animation-timing-function:ease-out}`,
      );
    }
    out += `@keyframes ${id}-p${p}{${stops.join("")}}`;
  });
  for (let c = 0; c < n; c++) {
    const at = (f: number) => pct((c + f) * L);
    const last = c === n - 1;
    const show = (name: string, a: number, b: number, from: string) =>
      `@keyframes ${id}-${name}${c}{` +
      (c === 0 && name === "q" ? "" : `0%,${at(a)}{opacity:0;${from}}`) +
      `${at(b)}{opacity:1;transform:none}` +
      (last
        ? ""
        : `${at(0.86)}{opacity:1;transform:none}${at(0.93)},100%{opacity:0;transform:translateY(-32px)}`) +
      `}`;
    out +=
      show("q", -0.06, 0.03, "transform:translateY(40px)") +
      show("a", 0.32, 0.42, "transform:translateY(28px)") +
      show("c", 0.4, 0.46, "transform:scale(.97)") +
      show("s", 0.58, 0.64, "transform:scale(1.7) rotate(-8deg)");
  }
  return out;
}

/**
 * The office's questions as one pinned scene. Loose papers assemble into the
 * answer as you scroll, once per question. Driven by a CSS view timeline; without
 * support for it, or with reduced motion, it is a plain list.
 */
export function AssemblyStory({
  id,
  title,
  chapters,
}: {
  id: string;
  title: string;
  chapters: Chapter[];
}) {
  const n = chapters.length;
  const play = (name: string) => ({ animationName: `${id}-${name}` });
  return (
    <section className={"story story-calm"} style={{ "--n": n }}>
      <style>{css(id, n)}</style>
      <div className="story-pin">
        <Container className="story-grid">
          <div className="story-copy">
            <h2 className="max-w-115 text-[17px] leading-[1.45] text-ink-600">
              <Words>{title}</Words>
            </h2>
            <ol className="story-list">
              {chapters.map((ch, c) => (
                <li key={ch.question}>
                  <p
                    className="sc text-[length:clamp(30px,4.2vw,60px)] leading-[1.06] text-balance font-medium tracking-[-0.045em]"
                    style={play(`q${c}`)}
                  >
                    “{ch.question}”
                  </p>
                  <p
                    className="sc max-w-130 text-[length:clamp(17px,1.5vw,20px)] leading-[1.5] text-ink-600"
                    style={play(`a${c}`)}
                  >
                    {ch.answer}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="story-canvas" aria-hidden="true">
            {PAPERS.map((name, p) => (
              <span
                key={name}
                className="sc story-paper"
                style={{
                  ...play(`p${p}`),
                  width: `${W}cqw`,
                  height: `${H}cqw`,
                  margin: `${-H / 2}cqw ${-W / 2}cqw`,
                }}
              >
                <span className="truncate font-mono text-[11px] text-ink-600">
                  {name}
                </span>
                <span
                  className={`h-1.5 w-3/5 ${p % 4 === 1 ? "bg-signal" : "bg-ink"}`}
                />
                {p % 3 === 1 ? (
                  <span className="flex-1 bg-ink-100" />
                ) : (
                  <>
                    <span className="h-1 bg-ink-200" />
                    <span className="h-1 bg-ink-200" />
                    <span className="h-1 w-4/5 bg-ink-200" />
                  </>
                )}
              </span>
            ))}
            {chapters.map(({ card }, c) => (
              <div
                key={card.head}
                className="sc story-card"
                style={play(`c${c}`)}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="text-[length:clamp(15px,3.2cqw,20px)] font-bold">
                    {card.head}
                  </span>
                  <span className="text-[13px] whitespace-nowrap text-ink-600">
                    Fictional data
                  </span>
                </span>
                {card.text && (
                  <span className="text-[length:clamp(15px,4.6cqw,29px)] leading-[1.45]">
                    {card.text}
                  </span>
                )}
                {card.rows?.map(([label, value]) => (
                  <span
                    key={label}
                    className="flex justify-between gap-4 border-t border-t-ink-100 pt-[clamp(6px,3.6cqw,23px)] sm:pb-[1cqw] text-[length:clamp(13px,3.6cqw,23px)] leading-[1.3]"
                  >
                    <span className="text-ink-600">{label}</span>
                    <span className="text-right font-semibold">{value}</span>
                  </span>
                ))}
                <span
                  className="sc mt-auto self-start rounded-md bg-success px-3.5 py-2 text-[length:clamp(14px,2.8cqw,18px)] font-bold text-white"
                  style={play(`s${c}`)}
                >
                  {card.stamp}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
