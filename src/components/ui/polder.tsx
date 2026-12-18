"use client";

import { useEffect, useRef } from "react";
import type { PolderOptions } from "@/lib/polder";
import type { PolderMessage, PolderFrame } from "@/lib/polder.worker";
import { cn } from "@/lib/cn";

type Body<T> = T extends { id: number } ? Omit<T, "id"> : never;

let worker: Worker | undefined;
let count = 0;
const STEPS = Array.from({ length: 41 }, (_, i) => i / 40);

/**
 * The 3D polder behind a section. It grows when it first comes into view, the
 * camera rises while the section scrolls past and shifts with the pointer.
 * One still picture under reduced motion, a ready-made image where 3D is not available.
 */
export function Polder({
  className,
  fade = 0,
  fadeBottom = 0,
  land,
  millAt,
  millFar,
  evening,
}: PolderOptions & {
  className?: string;
  /** Share of the height over which the picture melts into the page. */
  fade?: number;
  fadeBottom?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box || !("OffscreenCanvas" in window)) return;
    const id = ++count;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stop = new AbortController();
    const send = (m: Body<PolderMessage>) => worker?.postMessage({ id, ...m });
    let canvas: HTMLCanvasElement | undefined;

    const size = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = box;
      if (w && h) send({ type: "size", w, h, ratio: devicePixelRatio });
    });

    const start = () => {
      worker ??= new Worker(
        new URL("../../lib/polder.worker.ts", import.meta.url),
        { type: "module" },
      );
      const el = document.createElement("canvas");
      canvas = el;
      el.className =
        "size-full opacity-0 transition-opacity duration-700 ease-out";
      const ctx = el.getContext("bitmaprenderer");
      box.append(el);
      worker.addEventListener(
        "message",
        ({ data }: MessageEvent<PolderFrame>) => {
          if (data.id !== id) return;
          if (!data.frame) {
            box.style.background = `url(/polder-${evening ? "evening" : "morning"}.webp) bottom / cover`;
            return;
          }
          ctx?.transferFromImageBitmap(data.frame);
          el.style.opacity = "1";
        },
        { signal: stop.signal },
      );
      const options = { land, millAt, millFar, evening };
      send({ type: "start", options, still });
      size.observe(box);
      if (!still)
        window.addEventListener(
          "pointermove",
          (e) => send({ type: "look", x: (e.clientX / innerWidth) * 2 - 1 }),
          { passive: true, signal: stop.signal },
        );
    };

    const view = new IntersectionObserver(
      ([entry]) => {
        const { isIntersecting: on, boundingClientRect: r } = entry;
        if (on && !canvas) start();
        // 0 when the bottom edge enters the screen, 1 when it reaches the top
        const rise = Math.min(1, Math.max(0, 1 - r.bottom / innerHeight));
        const grow = r.bottom - (land ?? 200) * 0.6 < innerHeight;
        send({ type: "look", rise, grow });
        send({ type: "play", on });
      },
      { threshold: STEPS },
    );
    view.observe(box);

    return () => {
      stop.abort();
      size.disconnect();
      view.disconnect();
      send({ type: "stop" });
      canvas?.remove();
    };
  }, [land, millAt, millFar, evening]);

  const mask = `linear-gradient(to bottom, transparent, #000 ${fade * 100}%, #000 ${100 - fadeBottom * 100}%, transparent)`;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={
        fade || fadeBottom ? { maskImage: mask, WebkitMaskImage: mask } : {}
      }
      className={cn(
        "pointer-events-none absolute overflow-hidden bg-linear-to-b",
        evening ? "from-[#6f7fd0] to-[#efb7a6]" : "from-[#7fa5f2] to-[#dfe9fb]",
        className,
      )}
    />
  );
}
