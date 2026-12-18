/**
 * Article openers: pictures made of modules on a 48 by 16 grid. Each frame is a list of
 * cells with a tone. `ModuleField` flies the modules from one frame to the next, and
 * `CoverThumb` draws the last frame for the article list.
 */
export const COLS = 48;
export const ROWS = 16;
export type Tone = "main" | "accent" | "warn" | "quiet";
export type Cell = [col: number, row: number, tone: Tone];
export type Frame = { title: string; text: string; cells: Cell[] };
export type Cover = { ground: "ink" | "sky"; frames: Frame[] };

const FONT: Record<string, string> = {
  "0": "01110 10001 10011 10101 11001 10001 01110",
  "1": "00100 01100 00100 00100 00100 00100 01110",
  "2": "01110 10001 00001 00110 01000 10000 11111",
  "3": "11110 00001 00001 01110 00001 00001 11110",
  "4": "00010 00110 01010 10010 11111 00010 00010",
  "6": "01110 10000 10000 11110 10001 10001 01110",
  "7": "11111 00001 00010 00100 01000 01000 01000",
  "8": "01110 10001 10001 01110 10001 10001 01110",
  "%": "11001 11001 00010 00100 01000 10011 10011",
  ".": "0 0 0 0 0 0 1",
  $: "00100 01111 10100 01110 00101 11110 00100",
  A: "01110 10001 10001 11111 10001 10001 10001",
  E: "11111 10000 10000 11110 10000 10000 11111",
  I: "111 010 010 010 010 010 111",
  N: "10001 11001 10101 10011 10001 10001 10001",
  O: "01110 10001 10001 10001 10001 10001 01110",
  U: "10001 10001 10001 10001 10001 10001 01110",
  W: "10001 10001 10001 10101 10101 11011 10001",
};

/** Text in double-size pixels, centred on the grid. */
function text(s: string, tone: Tone = "accent"): Cell[] {
  const glyphs = [...s].map((ch) => FONT[ch].split(" "));
  const width = glyphs.reduce((w, g) => w + g[0].length * 2 + 2, -2);
  let x = Math.floor((COLS - width) / 2);
  const out: Cell[] = [];
  for (const g of glyphs) {
    g.forEach((line, r) =>
      [...line].forEach((bit, c) => {
        if (bit === "1")
          for (const [dx, dy] of [
            [0, 0],
            [1, 0],
            [0, 1],
            [1, 1],
          ])
            out.push([x + c * 2 + dx, 1 + r * 2 + dy, tone]);
      }),
    );
    x += g[0].length * 2 + 2;
  }
  return out;
}
const rect = (x: number, y: number, w: number, h: number, tone: Tone): Cell[] =>
  Array.from({ length: w * h }, (_, i) => [
    x + (i % w),
    y + Math.floor(i / w),
    tone,
  ]);
/** Every cell of the grid, with a tone or nothing. */
const paint = (at: (c: number, r: number) => Tone | null): Cell[] =>
  rect(0, 0, COLS, ROWS, "main").flatMap(([c, r]) => {
    const tone = at(c, r);
    return tone ? [[c, r, tone] as Cell] : [];
  });
/** Blocks in a row of `n` per line. */
const blocks = (
  nx: number,
  ny: number,
  w: number,
  h: number,
  tone: (i: number) => Tone | null,
): Cell[] => {
  const gx = Math.floor((COLS - nx * w) / (nx + 1));
  const gy = Math.floor((ROWS - ny * h) / (ny + 1));
  const ox = Math.floor((COLS - nx * w - (nx - 1) * gx) / 2);
  const oy = Math.floor((ROWS - ny * h - (ny - 1) * gy) / 2);
  return Array.from({ length: nx * ny }, (_, i) => i).flatMap((i) => {
    const t = tone(i);
    return t
      ? rect(
          ox + (i % nx) * (w + gx),
          oy + Math.floor(i / nx) * (h + gy),
          w,
          h,
          t,
        )
      : [];
  });
};
const ring = (gap: (angle: number) => boolean, tone: Tone): Cell[] =>
  paint((c, r) => {
    const x = c - 23.5;
    const y = r - 7.5;
    const d = Math.hypot(x, y);
    return d > 4.6 && d < 7.9 && !gap(Math.atan2(y, x)) ? tone : null;
  });
const EDGE = [9, 11, 6, 8, 3, 5, 10, 12, 7, 4, 6, 11];
const edgeAt = (c: number) => {
  const p = (c / COLS) * (EDGE.length - 1);
  const i = Math.floor(p);
  return EDGE[i] + (EDGE[i + 1] - EDGE[i]) * (p - i);
};
export const COVERS: Record<string, Cover> = {
  "what-not-to-automate": {
    ground: "sky",
    frames: [
      {
        title: "A week of office tasks",
        text: "One block per task.",
        cells: blocks(11, 3, 3, 3, () => "main"),
      },
      {
        title: "Most can be handed over",
        text: "The dark ones stay with a person.",
        cells: blocks(11, 3, 3, 3, (i) =>
          [8, 17, 24].includes(i) ? "main" : "accent",
        ),
      },
    ],
  },
  "ai-act-digital-omnibus-what-still-applies": {
    ground: "ink",
    frames: [
      {
        title: "High-risk rules: December 2027",
        text: "The strictest part of the AI Act was moved back.",
        cells: text("2027", "quiet"),
      },
      {
        title: "Two duties: now",
        text: "AI literacy and telling people when AI is involved did not wait.",
        cells: text("NOW"),
      },
    ],
  },
  "ai-transparency-rules-chatbots-and-labels": {
    ground: "ink",
    frames: [
      {
        title: "A visitor asks a question",
        text: "Something on your website answers.",
        cells: paint((c, r) => {
          const box = c >= 11 && c <= 36 && r >= 1 && r <= 11;
          const corner = (c === 11 || c === 36) && (r === 1 || r === 11);
          const tail = r > 11 && r < 15 && c >= 15 && c <= 18 - (r - 12);
          const dots =
            r >= 5 &&
            r <= 7 &&
            [17, 18, 19, 23, 24, 25, 29, 30, 31].includes(c);
          return (box && !corner && !dots) || tail ? "main" : null;
        }),
      },
      {
        title: "Say what it is",
        text: "People must be told when they are dealing with AI.",
        cells: text("AI"),
      },
    ],
  },
  "microsoft-365-price-change-copilot-business": {
    ground: "ink",
    frames: [
      {
        title: "Per person, per month",
        text: "The US list price of Copilot Business.",
        cells: text("$21", "main"),
      },
      {
        title: "Start with three",
        text: "Pilot with the people who write all day, not with the whole office.",
        cells: blocks(8, 3, 4, 4, (i) =>
          [3, 9, 14].includes(i) ? "accent" : "quiet",
        ),
      },
    ],
  },
  "where-does-your-ai-run": {
    ground: "ink",
    frames: [
      {
        title: "“Your data stays in the EU”",
        text: "One sentence from a supplier.",
        cells: text("EU", "main"),
      },
      {
        title: "Three separate questions",
        text: "Where is it stored, where is it processed, and whose law applies?",
        cells: blocks(
          3,
          1,
          11,
          11,
          (i) => (["accent", "main", "warn"] as const)[i],
        ),
      },
    ],
  },
  "what-nova-and-nba-say-about-ai": {
    ground: "ink",
    frames: [
      {
        title: "Two bodies, two documents",
        text: "One for lawyers, one for accountants.",
        cells: blocks(2, 1, 11, 14, () => "main").filter(
          ([c, r]) => !(r % 3 === 1 && r > 2 && c % 16 > 1 && c % 16 < 13),
        ),
      },
      {
        title: "The same message",
        text: "A professional checks the result and stays responsible.",
        cells: paint((c, r) => {
          const down = c >= 14 && c <= 21 && Math.abs(r - (c - 14 + 6)) <= 1;
          const up =
            c >= 20 && c <= 34 && Math.abs(r - (13 - (c - 21) * 0.9)) <= 1.2;
          return down || up ? "accent" : null;
        }),
      },
    ],
  },
  "jagged-frontier-which-tasks-to-give-ai": {
    ground: "sky",
    frames: [
      {
        title: "What you expect",
        text: "A straight line: AI does the easy work, people do the hard work.",
        cells: paint((_, r) => (r >= 8 ? "accent" : null)),
      },
      {
        title: "What the study found",
        text: "A jagged one. Two tasks that look alike can sit on either side.",
        cells: paint((c, r) =>
          r >= edgeAt(c) ? "accent" : r >= edgeAt(c) - 1.4 ? "main" : null,
        ),
      },
    ],
  },
  "legal-ai-tools-still-hallucinate": {
    ground: "sky",
    frames: [
      {
        title: "Every answer looks this good",
        text: "Fluent, confident and with a source.",
        cells: blocks(11, 3, 3, 4, () => "main"),
      },
      {
        title: "Up to one in three is not",
        text: "The test found errors in 17% to 33% of the answers.",
        cells: blocks(11, 3, 3, 4, (i) =>
          (i * 7) % 33 < 6 ? "warn" : (i * 7) % 33 < 11 ? "accent" : "main",
        ),
      },
    ],
  },
  "why-ai-saves-less-time-than-promised": {
    ground: "sky",
    frames: [
      {
        title: "One working week",
        text: "All of it, cut into 768 equal pieces.",
        cells: paint(() => "main"),
      },
      {
        title: "What AI users said they saved",
        text: "The blue pieces: 2.8% of their hours.",
        cells: paint((c, r) =>
          r >= 5 &&
          r <= 10 &&
          c >= 22 &&
          c <= 25 &&
          !(r === 5 && c < 24) &&
          !(r === 10 && c > 24)
            ? "accent"
            : "main",
        ),
      },
    ],
  },
  "ai-assistant-spreads-best-practice": {
    ground: "sky",
    frames: [
      {
        title: "One person knows how",
        text: "Everyone else asks, waits or guesses.",
        cells: blocks(9, 1, 3, 14, (i) => (i === 4 ? "accent" : null)).concat(
          blocks(9, 1, 3, 14, (i) => (i === 4 ? null : "main")).filter(
            ([, r]) => r >= 12,
          ),
        ),
      },
      {
        title: "The know-how spreads",
        text: "In the study, the newest people gained by far the most.",
        cells: blocks(9, 1, 3, 14, (i) => (i === 4 ? "accent" : null)).concat(
          blocks(9, 1, 3, 14, (i) => (i === 4 ? null : "main")).filter(
            ([c, r]) => r >= 4 + (c % 3),
          ),
        ),
      },
    ],
  },
  "ai-writing-faster-drafts-more-editing": {
    ground: "sky",
    frames: [
      {
        title: "Writing without AI",
        text: "The time one task takes.",
        cells: rect(4, 4, 40, 8, "main"),
      },
      {
        title: "Writing with AI",
        text: "40% shorter, and more of it goes into thinking and editing.",
        cells: rect(4, 4, 8, 8, "main").concat(rect(12, 4, 16, 8, "accent")),
      },
    ],
  },
  "chasing-clients-for-documents": {
    ground: "sky",
    frames: [
      {
        title: "The file in March",
        text: "Nothing is difficult. It is just not complete.",
        cells: blocks(10, 2, 3, 6, (i) =>
          [1, 4, 6, 11, 13, 17, 18].includes(i) ? null : "main",
        ),
      },
      {
        title: "The file you can start on",
        text: "The gaps found, the reminders drafted, and a person who approved them.",
        cells: blocks(10, 2, 3, 6, (i) =>
          [1, 4, 6, 11, 13, 17, 18].includes(i) ? "accent" : "main",
        ),
      },
    ],
  },
  "staff-shortage-and-work-pressure": {
    ground: "sky",
    frames: [
      {
        title: "Pressure goes round",
        text: "Late data, a peak, stress, someone leaves. Then it starts again.",
        cells: ring(() => false, "main"),
      },
      {
        title: "Break it at the start",
        text: "Less chasing means a lower peak for the people who stay.",
        cells: ring((a) => a < -0.5 && a > -1.5, "main").concat(
          rect(30, 0, 3, 3, "accent"),
        ),
      },
    ],
  },
  "shadow-ai-client-data-free-chatbots": {
    ground: "ink",
    frames: [
      {
        title: "Pasted in with good intentions",
        text: "A contract, a few figures, an email thread.",
        cells: paint((c, r) => {
          const body = c >= 15 && c <= 32 && r >= 7 && r <= 15;
          const hole = c >= 23 && c <= 24 && r >= 10 && r <= 12;
          const d = Math.hypot((c - 23.5) / 1.1, r - 7);
          const bow = r < 7 && d > 4.4 && d < 6.8 && c < 27;
          return (body && !hole) || bow ? "warn" : null;
        }),
      },
      {
        title: "One rule everyone can follow",
        text: "Fine, only in our own tool, or never.",
        cells: blocks(
          3,
          1,
          11,
          11,
          (i) => (["accent", "main", "warn"] as const)[i],
        ).filter(([c, r]) => Math.hypot(((c - 4) % 15) - 5, r - 7) < 5.8),
      },
    ],
  },
  "wwft-to-amlr-10-july-2027": {
    ground: "ink",
    frames: [
      {
        title: "Four owners, 25% each",
        text: "Today the line is “more than 25%”. On ownership alone, none of them crosses it.",
        cells: blocks(4, 1, 9, 12, () => "quiet"),
      },
      {
        title: "From 10 July 2027",
        text: "The line becomes “25% or more”. Now all four do.",
        cells: blocks(4, 1, 9, 12, () => "accent"),
      },
    ],
  },
  "fee-pressure-and-rising-costs": {
    ground: "sky",
    frames: [
      {
        title: "Ten hours of work",
        text: "Billed by the hour, ten hours is what the client pays.",
        cells: blocks(10, 1, 3, 12, () => "main"),
      },
      {
        title: "Seven hours of work",
        text: "Better process, lower invoice. Unless you change how you price.",
        cells: blocks(10, 1, 3, 12, (i) => (i < 7 ? "main" : null)).concat(
          blocks(10, 1, 3, 12, (i) => (i < 7 ? null : "warn")).filter(
            ([c, r]) => (c + r) % 2 === 0,
          ),
        ),
      },
    ],
  },
};
