/** Small seeded random source: the polder looks the same on every visit. */
export function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const CLOUD_SIZE = 64;
let cloud: Uint8Array<ArrayBuffer> | undefined;

/** Tiling 3D noise for the clouds. Red: billowing shapes. Green: fine detail. */
export function cloudNoise() {
  if (cloud) return cloud;
  const n = CLOUD_SIZE;
  const rnd = seeded(7);

  const cells = (f: number) => {
    const pts = Float32Array.from({ length: f ** 3 * 3 }, rnd);
    // 1 at a cell's centre, 0 far from any centre
    return (x: number, y: number, z: number) => {
      const [px, py, pz] = [(x / n) * f, (y / n) * f, (z / n) * f];
      const [ix, iy, iz] = [Math.floor(px), Math.floor(py), Math.floor(pz)];
      let best = 9;
      for (let k = -1; k < 2; k++)
        for (let j = -1; j < 2; j++)
          for (let i = -1; i < 2; i++) {
            const [cx, cy, cz] = [ix + i, iy + j, iz + k];
            const at =
              (((cz + f) % f) * f * f + ((cy + f) % f) * f + ((cx + f) % f)) *
              3;
            const dx = cx + pts[at] - px;
            const dy = cy + pts[at + 1] - py;
            const dz = cz + pts[at + 2] - pz;
            best = Math.min(best, dx * dx + dy * dy + dz * dz);
          }
      return Math.max(0, 1 - Math.sqrt(best));
    };
  };
  const a = cells(3);
  const b = cells(6);
  const c = cells(12);

  cloud = new Uint8Array(n ** 3 * 2);
  for (let z = 0, o = 0; z < n; z++)
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const mid = b(x, y, z);
        const fine = c(x, y, z);
        cloud[o++] = 255 * (a(x, y, z) * 0.62 + mid * 0.26 + fine * 0.12);
        cloud[o++] = 255 * (mid * 0.4 + fine * 0.6);
      }
  return cloud;
}
