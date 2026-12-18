import { createPolder, type PolderOptions } from "./polder";

/**
 * Draws every polder on the page off the main thread and posts finished frames.
 * (Safari does not show a canvas that was handed over to a worker.)
 */
export type PolderMessage = { id: number } & (
  | {
      type: "start";
      options: PolderOptions;
      still: boolean;
    }
  | { type: "size"; w: number; h: number; ratio: number }
  | { type: "play"; on: boolean }
  | { type: "look"; x?: number; rise?: number; grow?: boolean }
  | { type: "stop" }
);
/** No frame: this machine cannot draw the scene, so the page shows its picture. */
export type PolderFrame = { id: number; frame?: ImageBitmap };

const BUILD = 2.6; // seconds to assemble
const LOW = 4.5; // camera height in metres when the scene enters the screen
const HIGH = 13; // and when it leaves

type View = {
  options: PolderOptions;
  canvas: OffscreenCanvas;
  polder?: ReturnType<typeof createPolder>;
  still: boolean;
  on: boolean;
  clock: number; // seconds on screen
  grow: boolean; // the land is in sight
  age: number; // seconds of growing, so nothing grows unseen
  x: number;
  rise: number;
  toX: number;
  toRise: number;
  skip: boolean;
  slow: number; // recent frames that came late
};
/** Remote desktops and old PCs draw 3D on the processor: they get a ready-made image. */
const accelerated = (() => {
  const gl = new OffscreenCanvas(1, 1).getContext("webgl2", {
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return false;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = String(
    gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER),
  );
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|basic render|software/i.test(name);
})();

const views = new Map<number, View>();
let last = 0;
let running = false;

function paint(id: number, v: View) {
  const p = v.still ? 1 : Math.min(1, v.age / BUILD);
  const built = 1 - (1 - p) ** 2;
  v.polder?.draw(
    v.clock,
    built,
    2.2 + v.x * 1.6,
    LOW + v.rise * (HIGH - LOW) + (1 - built) * 5,
  );
  const frame = v.canvas.transferToImageBitmap();
  (postMessage as (m: PolderFrame, move: Transferable[]) => void)(
    { id, frame },
    [frame],
  );
}

function tick(now: number) {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;
  running = false;
  for (const [id, v] of views) {
    if (!v.on || v.still || !v.polder) continue;
    running = true;
    v.slow = Math.max(0, v.slow + (dt > 0.06 ? 1 : -1));
    if (v.slow > 30) v.still = true; // too heavy here: finish the picture and stop
    v.clock += dt;
    if (v.grow) v.age += dt;
    const ease = 1 - Math.exp(-dt * 4);
    const dx = v.toX - v.x;
    const dy = v.toRise - v.rise;
    v.x += dx * ease;
    v.rise += dy * ease;
    // Wind and clouds look fine at half speed; a moving camera gets every frame
    const moving =
      Math.abs(dx) + Math.abs(dy) > 0.004 || (v.grow && v.age < BUILD);
    v.skip = !moving && !v.skip;
    if (!v.skip || v.still) paint(id, v);
  }
  if (running) requestAnimationFrame(tick);
}

function wake() {
  if (running) return;
  running = true;
  last = performance.now();
  requestAnimationFrame(tick);
}

onmessage = ({ data }: MessageEvent<PolderMessage>) => {
  if (data.type === "start") {
    if (!accelerated) return postMessage({ id: data.id } satisfies PolderFrame);
    views.set(data.id, {
      canvas: new OffscreenCanvas(4, 4),
      options: data.options,
      still: data.still,
      on: true,
      clock: 0,
      grow: false,
      age: 0,
      x: 0,
      rise: data.still ? 0.4 : 0,
      toX: 0,
      toRise: 0,
      skip: false,
      slow: 0,
    });
    return;
  }
  const v = views.get(data.id);
  if (!v) return;
  if (data.type === "size") {
    try {
      v.polder ??= createPolder(v.canvas, v.options, data.w < 800);
    } catch {
      views.delete(data.id);
      postMessage({ id: data.id } satisfies PolderFrame);
      return;
    }
    v.polder.resize(data.w, data.h, data.ratio);
    paint(data.id, v);
    wake();
  } else if (data.type === "play") {
    v.on = data.on;
    wake();
  } else if (data.type === "look") {
    v.toX = data.x ?? v.toX;
    v.toRise = data.rise ?? v.toRise;
    v.grow ||= data.grow ?? false;
  } else {
    v.polder?.dispose();
    views.delete(data.id);
  }
};
