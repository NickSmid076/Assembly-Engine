"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * One clock per animated stage. `sec` advances once a second while the stage is
 * on screen and not paused, so a demo plays from its first step. Under reduced motion it never advances,
 * and callers show their final state through `reduce`.
 */
export function useStage() {
  const reduce = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const [sec, setSec] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const running = visible && !paused && !reduce;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const ref = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return {
    sec,
    reduce,
    paused,
    toggle: () => setPaused((p) => !p),
    /** `display` value for a dot travelling along an edge. */
    dot: (on: boolean) => (on && !reduce && !paused ? "inline" : "none"),
    /** Spread on the stage's root element. */
    stage: {
      ref,
      "data-running": running,
      "data-paused": paused,
    },
  };
}

export const edge = (on: boolean) => (on ? "edge on" : "edge");
export const edgeLight = (on: boolean) => (on ? "edge-l on" : "edge-l");

export const C = {
  blue: "#7c9aff",
  amber: "#f0a85a",
  green: "#5bc98e",
  red: "#ff8a80",
  muted: "#a9b5cb",
  text: "#f2f5fb",
  line: "rgba(255,255,255,0.12)",
  raised: "#13264a",
  ink: "#0b1b33",
  signal: "#2e5bff",
  white: "#ffffff",
} as const;

/** The same roles for demos in a white window. */
export const L = {
  blue: "#2e5bff",
  amber: "#a3530a",
  green: "#147a4b",
  red: "#c2362f",
  muted: "#4a5872",
  text: "#0b1b33",
  line: "#d0d8e5",
  raised: "#ffffff",
  ink: "#0b1b33",
  signal: "#2e5bff",
  white: "#ffffff",
} as const;

/** True for a border colour that marks an active part. */
export const lit = (color: string) =>
  [C, L].some((p) =>
    ([p.blue, p.green, p.amber, p.red, p.signal] as string[]).includes(color),
  );

/** Opacity of steps that are not active yet. High enough to keep text at 4.5:1. */
export const DIM = { dark: 0.82, light: 0.88 } as const;

/** Colours of a pressed or unpressed pill button, on a dark or a light ground. */
export const pill = (on: boolean, ground: "dark" | "light") =>
  ground === "dark"
    ? {
        pressed: on,
        bg: on ? C.signal : "transparent",
        border: on ? C.signal : "rgba(255,255,255,0.28)",
        fg: C.text,
      }
    : {
        pressed: on,
        bg: on ? C.ink : C.white,
        border: on ? C.ink : "#7d8aa3",
        fg: on ? C.text : C.ink,
      };
