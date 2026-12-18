"use client";

import { useEffect, useRef, useState } from "react";
import { PauseButton } from "@/components/ui/stage";
import { cn } from "@/lib/cn";
import { COLS, COVERS, ROWS, type Cell, type Tone } from "@/lib/covers";
import { useStage } from "@/lib/use-stage";

type Rgb = [number, number, number];
const PALETTE: Record<"ink" | "sky", Record<Tone, Rgb> & { grid: string }> = {
  ink: {
    main: [242, 245, 251],
    accent: [124, 154, 255],
    warn: [240, 168, 90],
    quiet: [91, 105, 131],
    grid: "rgba(255,255,255,0.07)",
  },
  sky: {
    main: [11, 27, 51],
    accent: [46, 91, 255],
    warn: [217, 130, 43],
    quiet: [180, 192, 211],
    grid: "rgba(46,91,255,0.1)",
  },
};
const HOLD = 5; // seconds per frame
const FLIGHT = 900;
const STAGGER = 650;

type Module = {
  x: number;
  y: number;
  color: Rgb;
  alpha: number;
  fx: number;
  fy: number;
  from: Rgb;
  tx: number;
  ty: number;
  to: Rgb;
  delay: number;
  bend: number;
  /** Pushed aside by the pointer. */
  px: number;
  py: number;
};

const order = (cells: Cell[]) =>
  [...cells].sort((a, b) => a[0] + a[1] * 0.35 - (b[0] + b[1] * 0.35));
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** An article's opener: modules fly from one picture to the next, and make room for the pointer. */
export function ModuleField({ slug }: { slug: string }) {
  const cover = COVERS[slug];
  const v = useStage();
  const [pick, setPick] = useState<number>();
  const canvas = useRef<HTMLCanvasElement>(null);
  const modules = useRef<Module[]>([]);
  const kick = useRef<(start?: boolean) => void>(() => {});
  const last = cover.frames.length - 1;
  const active =
    pick ?? (v.reduce ? last : Math.floor(v.sec / HOLD) % cover.frames.length);
  const reduce = v.reduce;

  // One drawing loop per field. It only runs while something moves.
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const colors = PALETTE[cover.ground];
    const pointer = { x: -99, y: -99 };
    let raf = 0;
    let t0 = 0;
    let unit = 0;

    const draw = (now: number) => {
      raf = 0;
      const time = now - t0;
      let moving = time < FLIGHT + STAGGER;
      ctx.setTransform(unit, 0, 0, unit, 0, 0);
      ctx.clearRect(0, 0, COLS, ROWS);
      ctx.fillStyle = colors.grid;
      for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < COLS; c++)
          ctx.fillRect(c + 0.08, r + 0.08, 0.84, 0.84);
      for (const m of modules.current) {
        const t = Math.max(0, Math.min(1, (time - m.delay) / FLIGHT));
        const e = ease(t);
        const lift = Math.sin(Math.PI * t);
        m.x = mix(m.fx, m.tx, e);
        m.y = mix(m.fy, m.ty, e) - lift * m.bend;
        m.color = [0, 1, 2].map((i) => mix(m.from[i], m.to[i], e)) as Rgb;
        m.alpha = Math.min(1, m.alpha + 0.06);
        const dx = m.x - pointer.x;
        const dy = m.y - pointer.y;
        const d = Math.hypot(dx, dy) || 1;
        const push = d < 5 ? (5 - d) * 0.45 : 0;
        m.px += ((dx / d) * push - m.px) * 0.18;
        m.py += ((dy / d) * push - m.py) * 0.18;
        if (Math.abs(m.px) + Math.abs(m.py) > 0.01 || m.alpha < 1)
          moving = true;
        const far = Math.hypot(m.tx - m.fx, m.ty - m.fy) > 0.5;
        const size = 0.84 * (1 + (far ? lift * 0.35 : 0));
        ctx.save();
        ctx.translate(m.x + 0.5 + m.px, m.y + 0.5 + m.py);
        if (far) ctx.rotate(lift * m.bend * 0.5);
        ctx.globalAlpha = reduce ? 1 : m.alpha;
        ctx.fillStyle = `rgb(${m.color.map(Math.round).join()})`;
        ctx.fillRect(-size / 2, -size / 2, size, size);
        ctx.restore();
      }
      if (moving && !reduce) raf = requestAnimationFrame(draw);
    };
    kick.current = (start) => {
      if (start) t0 = reduce ? -1e6 : performance.now();
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const size = new ResizeObserver(() => {
      const dpr = Math.min(2, window.devicePixelRatio);
      el.width = Math.round(el.clientWidth * dpr);
      el.height = Math.round((el.width * ROWS) / COLS);
      unit = el.width / COLS;
      kick.current();
    });
    size.observe(el);
    const move = (e: PointerEvent) => {
      if (reduce || e.pointerType !== "mouse") return;
      const b = el.getBoundingClientRect();
      pointer.x = ((e.clientX - b.left) / b.width) * COLS - 0.5;
      pointer.y = ((e.clientY - b.top) / b.height) * ROWS - 0.5;
      kick.current();
    };
    const leave = () => {
      pointer.x = pointer.y = -99;
      kick.current();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [cover, reduce]);

  // New frame: every module gets a seat. With fewer seats than modules, they share.
  useEffect(() => {
    const colors = PALETTE[cover.ground];
    const count = Math.max(...cover.frames.map((f) => f.cells.length));
    const seats = order(cover.frames[active].cells);
    const before = modules.current;
    modules.current = Array.from({ length: count }, (_, i) => {
      const [c, r, tone] = seats[Math.floor((i * seats.length) / count)];
      const old = before[i];
      const noise = ((i * 73) % 97) / 97;
      const fx = old?.x ?? c + (noise - 0.5) * 22;
      const fy = old?.y ?? r + (((i * 31) % 89) / 89 - 0.5) * 22;
      const still = old && Math.hypot(c - fx, r - fy) < 0.5;
      return {
        x: fx,
        y: fy,
        color: old?.color ?? colors[tone],
        alpha: old?.alpha ?? 0,
        fx,
        fy,
        from: old?.color ?? colors[tone],
        tx: c,
        ty: r,
        to: colors[tone],
        delay: (c / COLS) * STAGGER * 0.7 + noise * STAGGER * 0.3,
        bend: still ? 0 : (noise - 0.35) * 4,
        px: old?.px ?? 0,
        py: old?.py ?? 0,
      };
    });
    kick.current(true);
  }, [active, cover, reduce]);

  const dark = cover.ground === "ink";
  return (
    <div className="px-0 sm:px-3">
      <figure
        {...v.stage}
        className={cn(
          "sm:rounded-lg",
          dark ? "dark bg-ink text-on-dark" : "bg-sky text-ink",
        )}
      >
        <div className="mx-auto flex max-w-312 flex-col gap-8 px-6 py-10 sm:py-14">
          <canvas
            ref={canvas}
            aria-hidden="true"
            className="block aspect-[3/1] w-full"
          />
          <figcaption className="flex items-start justify-between gap-4">
            <span
              className="grid grow gap-x-10 gap-y-2 md:grid-cols-2"
              role="group"
              aria-label="Choose a picture"
            >
              {cover.frames.map((f, i) => (
                <button
                  key={f.title}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setPick(i)}
                  className={cn(
                    "tab relative flex flex-col gap-1 border-t py-3 text-left",
                    dark ? "border-white/24" : "border-ink-300",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "link-fill-x absolute inset-x-0 -top-px h-0.5",
                      dark ? "bg-signal-dark" : "bg-signal",
                    )}
                    data-full={i === active}
                  />
                  <span className="text-[18px] font-semibold tracking-[-0.015em]">
                    {f.title}
                  </span>
                  <span
                    className={cn(
                      "max-w-115 text-[16px] leading-[1.5]",
                      dark ? "text-on-dark-muted" : "text-ink-700",
                    )}
                  >
                    {f.text}
                  </span>
                </button>
              ))}
            </span>
            <PauseButton
              paused={v.paused}
              onToggle={() => {
                setPick(undefined);
                v.toggle();
              }}
              className="border-transparent"
            />
          </figcaption>
        </div>
      </figure>
    </div>
  );
}
