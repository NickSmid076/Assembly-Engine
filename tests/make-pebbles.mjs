// Usage: node tests/make-pebbles.mjs
// Writes public/models/pebbles.glb: a stack of four smooth stones, shown at the end of a page.
import { writeFileSync } from "node:fs";
import { Color, IcosahedronGeometry, Quaternion, Euler } from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

/** Bottom to top: radius, height share, colour, sideways shift, tilt. */
const STONES = [
  { r: 1.0, flat: 0.42, colour: "#0b1b33", x: 0.0, tilt: 0.03, seed: 1 },
  { r: 0.78, flat: 0.46, colour: "#2e5bff", x: 0.1, tilt: -0.07, seed: 2 },
  { r: 0.58, flat: 0.5, colour: "#dde5ff", x: -0.06, tilt: 0.09, seed: 3 },
  { r: 0.36, flat: 0.62, colour: "#ffffff", x: 0.04, tilt: -0.05, seed: 4 },
];

/** A sphere pushed in and out by a few slow waves, so no two stones match. */
function stone(seed) {
  const g = mergeVertices(new IcosahedronGeometry(1, 8).deleteAttribute("uv"));
  const p = g.getAttribute("position");
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const k =
      1 +
      0.09 * Math.sin(1.7 * x + seed * 2.1) * Math.cos(1.3 * z - seed) +
      0.06 * Math.sin(2.3 * y + 1.1 * x + seed * 0.7) +
      0.04 * Math.cos(2.9 * z + seed * 1.9);
    p.setXYZ(i, x * k, y * k, z * k);
  }
  g.computeVertexNormals();
  return g;
}

const chunks = [];
const views = [];
const accessors = [];
let offset = 0;
function add(array, target, type, minmax) {
  const bytes = Buffer.from(array.buffer, array.byteOffset, array.byteLength);
  const pad = (4 - (bytes.length % 4)) % 4;
  views.push({ buffer: 0, byteOffset: offset, byteLength: bytes.length, target });
  chunks.push(bytes, Buffer.alloc(pad));
  offset += bytes.length + pad;
  accessors.push({
    bufferView: views.length - 1,
    componentType: type === "SCALAR" ? 5123 : 5126,
    count: array.length / (type === "SCALAR" ? 1 : 3),
    type,
    ...minmax,
  });
  return accessors.length - 1;
}

const gltf = {
  asset: { version: "2.0", generator: "assembly-engine make-pebbles" },
  scene: 0,
  scenes: [{ nodes: STONES.map((_, i) => i) }],
  nodes: [],
  meshes: [],
  materials: [],
};
let y = 0;
STONES.forEach((s, i) => {
  const g = stone(s.seed);
  g.computeBoundingBox();
  const { min, max } = g.boundingBox;
  const position = add(g.getAttribute("position").array, 34962, "VEC3", {
    min: min.toArray(),
    max: max.toArray(),
  });
  const normal = add(g.getAttribute("normal").array, 34962, "VEC3");
  const indices = add(new Uint16Array(g.index.array), 34963, "SCALAR");
  const c = new Color(s.colour); // three keeps colours linear, as glTF wants them
  gltf.materials.push({
    name: `stone-${i}`,
    pbrMetallicRoughness: {
      baseColorFactor: [c.r, c.g, c.b, 1],
      metallicFactor: 0,
      roughnessFactor: 0.42,
    },
  });
  gltf.meshes.push({
    primitives: [{ attributes: { POSITION: position, NORMAL: normal }, indices, material: i }],
  });
  const h = s.r * s.flat;
  y += h * 0.94;
  gltf.nodes.push({
    name: `stone-${i}`,
    mesh: i,
    translation: [s.x, y, 0],
    rotation: new Quaternion().setFromEuler(new Euler(s.tilt, s.seed * 1.3, s.tilt * 0.6)).toArray(),
    scale: [s.r, h, s.r * 0.9],
  });
  y += h * 0.94;
});
const bin = Buffer.concat(chunks);
gltf.buffers = [{ byteLength: bin.length }];
gltf.bufferViews = views;
gltf.accessors = accessors;

let json = Buffer.from(JSON.stringify(gltf));
json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)]);
const head = Buffer.alloc(12);
head.writeUInt32LE(0x46546c67, 0);
head.writeUInt32LE(2, 4);
head.writeUInt32LE(12 + 8 + json.length + 8 + bin.length, 8);
const chunk = (type, data) => {
  const h = Buffer.alloc(8);
  h.writeUInt32LE(data.length, 0);
  h.writeUInt32LE(type, 4);
  return Buffer.concat([h, data]);
};
writeFileSync(
  new URL("../public/models/pebbles.glb", import.meta.url),
  Buffer.concat([head, chunk(0x4e4f534a, json), chunk(0x004e4942, bin)]),
);
console.log("pebbles.glb", Math.round((20 + json.length + bin.length) / 1024), "kB, height", y.toFixed(2));
