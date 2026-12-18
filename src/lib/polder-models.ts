import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CircleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  Euler,
  Matrix4,
  OctahedronGeometry,
  Quaternion,
  Vector3,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { seeded } from "./polder-noise";

/** The things that stand in the polder, built from simple solids. Units are metres. */

type V3 = [number, number, number];

/** Places a solid and paints it one colour. */
function part(
  geometry: BufferGeometry,
  colour: string,
  at: V3 = [0, 0, 0],
  turn: V3 = [0, 0, 0],
) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  g.deleteAttribute("uv");
  g.applyMatrix4(
    new Matrix4().compose(
      new Vector3(...at),
      new Quaternion().setFromEuler(new Euler(...turn)),
      new Vector3(1, 1, 1),
    ),
  );
  return paint(g, () => colour);
}

function paint(g: BufferGeometry, colour: (y: number) => string | Color) {
  const pos = g.getAttribute("position");
  const out = new Float32Array(pos.count * 3);
  const c = new Color();
  for (let i = 0; i < pos.count; i++)
    c.set(colour(pos.getY(i))).toArray(out, i * 3);
  return g.setAttribute("color", new BufferAttribute(out, 3));
}

const box = (
  w: number,
  h: number,
  d: number,
  colour: string,
  at?: V3,
  turn?: V3,
) => part(new BoxGeometry(w, h, d), colour, at, turn);

/** Leaves as small discs around a crown, shaded as one soft volume. */
function crown(
  count: number,
  leaf: number,
  seed: number,
  shape: (h: number) => number,
  base: number,
  height: number,
) {
  const rnd = seeded(seed);
  const leaves: BufferGeometry[] = [];
  const dark = new Color("#2f5a35");
  const light = new Color("#8fb765");
  for (let i = 0; i < count; i++) {
    const h = rnd();
    const a = rnd() * Math.PI * 2;
    const reach = Math.sqrt(0.25 + 0.75 * rnd());
    const r = shape(h) * reach;
    const at = new Vector3(Math.cos(a) * r, base + h * height, Math.sin(a) * r);
    const g = new CircleGeometry(leaf * (0.6 + rnd() * 0.7), 5).toNonIndexed();
    g.deleteAttribute("uv");
    g.rotateX(rnd() * 6.3).rotateY(rnd() * 6.3);
    g.translate(at.x, at.y, at.z);
    const normal = new Vector3(
      Math.cos(a) * reach,
      (h - 0.35) * 1.1,
      Math.sin(a) * reach,
    ).normalize();
    const n = g.getAttribute("normal");
    for (let k = 0; k < n.count; k++) n.setXYZ(k, normal.x, normal.y, normal.z);
    const shade = dark
      .clone()
      .lerp(light, reach * 0.55 + h * 0.25 + rnd() * 0.2);
    leaves.push(paint(g, () => shade));
  }
  return leaves;
}

/** Lombardy poplar: the tall, narrow tree along Dutch roads. */
export const poplar = () =>
  mergeGeometries([
    part(new CylinderGeometry(0.14, 0.3, 5, 5), "#5b4f45", [0, 2.5, 0]),
    ...crown(
      1100,
      0.34,
      3,
      (h) => 1.75 * Math.sin(Math.PI * Math.min(1, h * 0.86 + 0.14)) ** 0.7,
      1.6,
      14.5,
    ),
  ]);

/** Pollard willow: short trunk, round head. */
export const willow = () =>
  mergeGeometries([
    part(new CylinderGeometry(0.34, 0.45, 2.4, 6), "#5d5248", [0, 1.2, 0]),
    ...crown(
      900,
      0.27,
      11,
      (h) => 2.3 * Math.sqrt(Math.max(0, 1 - (2 * h - 1) ** 2)) + 0.1,
      1.9,
      3.9,
    ),
  ]);

/** Hyacinths: a handful of flower spikes with leaves. */
export function flowers() {
  const rnd = seeded(5);
  const parts: BufferGeometry[] = [];
  for (let i = 0; i < 6; i++) {
    const x = (rnd() - 0.5) * 0.8;
    const z = (rnd() - 0.5) * 0.7;
    const h = 0.42 + rnd() * 0.2;
    const spike = new OctahedronGeometry(1, 0);
    spike.scale(0.11, 0.21, 0.11);
    // round shading and a darker foot, so a spike reads as petals, not facets
    const at = spike.getAttribute("position");
    const n = spike.getAttribute("normal");
    for (let k = 0; k < n.count; k++) {
      const v = new Vector3().fromBufferAttribute(at, k).normalize();
      n.setXYZ(k, v.x, v.y * 0.6 + 0.45, v.z);
    }
    spike.deleteAttribute("uv");
    const foot = new Color("#7d8f9c");
    const tip = new Color("#ffffff");
    paint(spike, (y) => foot.clone().lerp(tip, Math.min(1, (y + 0.21) * 3)));
    parts.push(spike.rotateY(rnd() * 3).translate(x, h, z));
  }
  return mergeGeometries(parts);
}

/** A tuft of blades, for leaves, grass and reeds. */
export function tuft(blades: number, height: number, spread: number) {
  const rnd = seeded(blades);
  const pos: number[] = [];
  for (let i = 0; i < blades; i++) {
    const a = rnd() * Math.PI * 2;
    const x = (rnd() - 0.5) * spread;
    const z = (rnd() - 0.5) * spread;
    const h = height * (0.6 + rnd() * 0.5);
    const w = 0.035 + height * 0.022;
    const lean = height * 0.28;
    pos.push(x - Math.cos(a) * w, 0, z - Math.sin(a) * w);
    pos.push(x + Math.cos(a) * w, 0, z + Math.sin(a) * w);
    pos.push(x + Math.sin(a) * lean, h, z + Math.cos(a) * lean);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
  const up = new Float32Array(pos.length);
  for (let i = 1; i < up.length; i += 3) up[i] = 1;
  g.setAttribute("normal", new BufferAttribute(up, 3));
  const foot = new Color("#6d7f55");
  const tip = new Color("#ffffff");
  return paint(g, (y) => foot.clone().lerp(tip, Math.min(1, y / height)));
}

/** Octagonal thatched polder mill. The sails are separate, so they can turn. */
export function mill() {
  const turned = Math.PI / 8;
  const body = mergeGeometries([
    part(
      new CylinderGeometry(4.5, 4.9, 2.6, 8),
      "#a9705a",
      [0, 1.3, 0],
      [0, turned, 0],
    ),
    part(
      new CylinderGeometry(4.7, 4.7, 0.35, 8),
      "#f4f4ee",
      [0, 2.75, 0],
      [0, turned, 0],
    ),
    part(
      new CylinderGeometry(2.5, 4.5, 10.6, 8),
      "#75695b",
      [0, 8.2, 0],
      [0, turned, 0],
    ),
    part(
      new CylinderGeometry(2.85, 2.65, 0.5, 8),
      "#f4f4ee",
      [0, 13.7, 0],
      [0, turned, 0],
    ),
    part(
      new CylinderGeometry(1.1, 2.75, 2.4, 8),
      "#5f5549",
      [0, 15.1, 0],
      [0, turned, 0],
    ),
    box(1.3, 1.5, 0.4, "#f4f4ee", [0, 14.8, 2.4]),
    part(
      new CylinderGeometry(0.32, 0.32, 1.8, 8),
      "#3f3a36",
      [0, 14.8, 3],
      [Math.PI / 2, 0, 0],
    ),
    box(1.3, 2.1, 0.25, "#2c4a3a", [0, 1.05, 4.6]),
    box(0.9, 1.1, 0.3, "#f4f4ee", [0, 6.2, 3.42], [-0.18, 0, 0]),
    box(0.9, 1.1, 0.3, "#f4f4ee", [0, 10, 2.78], [-0.18, 0, 0]),
  ]);
  const sail: BufferGeometry[] = [];
  for (let s = 0; s < 4; s++) {
    const turn = new Matrix4().makeRotationZ((s * Math.PI) / 2);
    const arm = [box(0.3, 10.8, 0.26, "#4c3f37", [0, 5.4, 0])];
    for (let i = 0; i < 11; i++)
      arm.push(box(1.9, 0.09, 0.09, "#6b5a4d", [0.85, 1.8 + i * 0.86, 0]));
    for (const x of [0.65, 1.22, 1.8])
      arm.push(box(0.09, 8.8, 0.09, "#6b5a4d", [x, 6.1, 0]));
    arm.push(box(1.05, 8.3, 0.04, "#f3efe4", [0.95, 6, -0.07]));
    sail.push(...arm.map((g) => g.applyMatrix4(turn)));
  }
  return { body, sails: mergeGeometries(sail) };
}

/** Brick farmhouse with a tiled roof, plus the evening light behind its windows. */
export function farm() {
  const roof = new CylinderGeometry(0.01, 5.6, 5, 4, 1);
  roof.rotateY(Math.PI / 4).scale(1, 1, 2.1);
  const barn = new CylinderGeometry(0.01, 6.2, 5.4, 4, 1);
  barn.rotateY(Math.PI / 4).scale(1.5, 1, 1);
  const house = mergeGeometries([
    box(7, 3, 15, "#b9806a", [0, 1.5, 0]),
    part(roof, "#a5543d", [0, 5.5, 0]),
    box(0.9, 2.4, 0.9, "#8c5a4a", [0, 7.1, 3.5]),
    box(13, 3, 8, "#55625c", [15, 1.5, -6]),
    part(barn, "#5f5a52", [15, 5.7, -6]),
    ...[-2, 2].flatMap((x) => [box(1.3, 1.5, 0.12, "#f4f4ee", [x, 1.7, 7.52])]),
  ]);
  const panes = mergeGeometries([
    box(1, 1.2, 0.1, "#ffffff", [-2, 1.7, 7.6]),
    box(1, 1.2, 0.1, "#ffffff", [2, 1.7, 7.6]),
  ]);
  return { house, panes };
}

/** Village church on the horizon. */
export const church = () =>
  mergeGeometries([
    box(7, 20, 7, "#96705f", [0, 10, 0]),
    part(new ConeGeometry(4.2, 18, 8), "#55606b", [0, 29, 0]),
    box(11, 9, 24, "#96705f", [0, 4.5, -14]),
    part(
      new CylinderGeometry(0.01, 8.6, 8, 4, 1)
        .rotateY(Math.PI / 4)
        .scale(0.95, 1, 2),
      "#58606a",
      [0, 12.8, -14],
    ),
  ]);

export function turbine() {
  const tower = mergeGeometries([
    part(new CylinderGeometry(1.1, 2.2, 84, 8), "#ffffff", [0, 42, 0]),
    box(3, 3.2, 8, "#ffffff", [0, 85, -1]),
  ]);
  const blades: BufferGeometry[] = [];
  for (let i = 0; i < 3; i++) {
    const b = new ConeGeometry(1.5, 44, 4).scale(1, 1, 0.25);
    b.translate(0, 23, 0).rotateZ((i * Math.PI * 2) / 3);
    blades.push(part(b, "#ffffff"));
  }
  return { tower, rotor: mergeGeometries(blades) };
}
