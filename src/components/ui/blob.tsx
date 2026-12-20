import { cn } from "@/lib/cn";

const SHAPES = [
  "M421 63c62 37 112 97 124 166 12 70-14 149-63 206-49 58-121 94-193 96-73 2-146-30-190-85C55 391 40 313 55 241c15-73 60-139 123-176 63-36 181-38 243-2Z",
  "M300 40c80-10 170 30 215 100s45 170 5 245-120 135-205 150-175-15-235-75S-5 320 15 240 80 90 150 60s70-10 150-20Z",
  "M338 52c74 12 150 55 186 121 37 66 34 155-2 224-36 68-105 117-180 137-74 20-154 11-214-31C68 461 28 386 24 309c-4-78 28-158 86-205 59-48 154-64 228-52Z",
];

/** A soft, hand-drawn shape that sits behind content. Position and colour it with classes. */
export function Blob({
  shape = 0,
  className,
}: {
  shape?: 0 | 1 | 2;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 560"
      className={cn("pointer-events-none absolute fill-current", className)}
    >
      <path d={SHAPES[shape]} />
    </svg>
  );
}
