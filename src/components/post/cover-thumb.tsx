import { cn } from "@/lib/cn";
import { COLS, COVERS, ROWS, type Tone } from "@/lib/covers";

const FILL: Record<"ink" | "sky", Record<Tone, string>> = {
  ink: {
    main: "#f2f5fb",
    accent: "#7c9aff",
    warn: "#f0a85a",
    quiet: "#5b6983",
  },
  sky: {
    main: "#0b1b33",
    accent: "#2e5bff",
    warn: "#d9822b",
    quiet: "#b4c0d3",
  },
};

/** The last frame of an article's opener, drawn small. Decorative: the title says it all. */
export function CoverThumb({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const cover = COVERS[slug];
  const ground = cover.ground;
  const cells = cover.frames.at(-1)!.cells;
  const tones = [...new Set(cells.map((c) => c[2]))];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "block overflow-hidden rounded-md",
        ground === "ink" ? "bg-ink" : "bg-sky",
        className,
      )}
    >
      <svg viewBox={`-3 -3 ${COLS + 6} ${ROWS + 6}`} className="block w-full">
        {tones.map((t) => (
          <path
            key={t}
            fill={FILL[ground][t]}
            d={cells
              .filter((c) => c[2] === t)
              .map(([c, r]) => `M${c} ${r}h.84v.84h-.84z`)
              .join("")}
          />
        ))}
      </svg>
    </span>
  );
}
