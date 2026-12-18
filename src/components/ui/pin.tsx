"use client";

import { createContext, use, useEffect, useRef, useState } from "react";

const Step = createContext<number | null>(null);

/** The step the visitor has scrolled to in the surrounding `Pin`, or null when it is not pinned. */
export const useScrollStep = () => use(Step);

/**
 * Holds its section on screen while the visitor scrolls through `steps`, so the
 * scroll tells the story instead of the clock. On small or short screens and with
 * reduced motion it does nothing, and the demo inside runs on its own clock.
 */
export function Pin({
  steps,
  vh = 45,
  children,
}: {
  steps: number;
  /** Scroll distance per step, in viewport heights. */
  vh?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<number | null>(null);

  useEffect(() => {
    const marks = [...ref.current!.querySelectorAll(":scope > .pin-mark")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) setStep(marks.indexOf(e.target));
        // Not displayed means not pinned: hand the demo back to its clock.
        if (!marks[0].getClientRects().length) setStep(null);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    marks.forEach((m) => io.observe(m));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="pin" style={{ "--run": `${steps * vh}vh` }}>
      {Array.from({ length: steps }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="pin-mark"
          style={{ top: `${50 + i * vh}vh`, height: `${vh}vh` }}
        />
      ))}
      <div className="pin-view">
        <Step value={step}>{children}</Step>
      </div>
    </div>
  );
}
