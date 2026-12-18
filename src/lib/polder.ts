import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Data3DTexture,
  DirectionalLight,
  DoubleSide,
  Group,
  HalfFloatType,
  HemisphereLight,
  InstancedMesh,
  LinearFilter,
  Matrix4,
  Mesh,
  MeshLambertMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  RepeatWrapping,
  RGFormat,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import {
  church,
  farm,
  flowers,
  mill,
  poplar,
  tuft,
  turbine,
  willow,
} from "./polder-models";
import { CLOUD_SIZE, cloudNoise, seeded } from "./polder-noise";

/**
 * A Dutch polder in 3D: bulb fields, canals that mirror the sky, poplars and a
 * mill under real (ray marched) clouds. All geometry is made here, so there are
 * no model files to load. The camera looks level down the canal, which keeps the
 * horizon at a fixed height on the page. Units are metres.
 */
export type PolderOptions = {
  /** Height of the land below the horizon, in CSS pixels. */
  land?: number;
  /** Where the mill stands: -0.5 is the left edge, 0.5 the right. */
  millAt?: number;
  /** Metres to the mill. */
  millFar?: number;
  evening?: boolean;
};

const MORNING = {
  zenith: "#2463ee",
  haze: "#dcebff",
  glow: "#fff3dc",
  sun: "#fff0d8",
  sunPower: 4.1,
  cloudShade: "#d3e1fa",
  sky: "#c4d8ff",
  bounce: "#8f9a72",
  skyPower: 2.1,
  water: "#23509a",
  at: [0.86, 0.44, 0.1],
  mist: 0.00105,
  cover: 0.385,
};
const EVENING: typeof MORNING = {
  zenith: "#3a55b8",
  haze: "#efb7a6",
  glow: "#ffd08c",
  sun: "#ffab66",
  sunPower: 3.6,
  cloudShade: "#7d76b4",
  sky: "#9aa0e6",
  bounce: "#4a4a70",
  skyPower: 1.75,
  water: "#1c2f66",
  at: [0.26, 0.085, -1],
  mist: 0.0021,
  cover: 0.4,
};

const GRASS = ["#7fae58", "#6c9f50", "#93bb66"];
const BLOOM = { blue: "#3f63f5", lilac: "#8f94f4", white: "#f3f5ff" };
const ROW = 1.5; // metres between bulb rows
const CANAL = 5; // half width of the water in the middle
const BANK = 1.8;
const FIELD = 25.5;
const DITCH = 2.6;
const PITCH = FIELD + BANK * 2 + DITCH;
const BANDS = [8, -78, -150, -240, -370, -560, -860, -2600];

const HAZE = /* glsl */ `
uniform vec3 uHaze, uGlow, uSunDir;
vec3 haze(vec3 dir) {
  float s = max(dot(dir, uSunDir), 0.0);
  return mix(uHaze, uGlow, pow(s, 5.0) * 0.85);
}`;
const NOISE2 = /* glsl */ `
float hash2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y);
}`;

export function createPolder(
  canvas: OffscreenCanvas,
  { land = 200, millAt = 0.36, millFar = 128, evening = false }: PolderOptions,
  light: boolean,
) {
  const look = evening ? EVENING : MORNING;
  const rnd = seeded(evening ? 23 : 12);
  const sunDir = new Vector3(...(look.at as [number, number, number]));
  sunDir.normalize();

  const renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;

  const u = {
    uT: { value: 0 },
    uBuilt: { value: 1 },
    uHaze: { value: new Color(look.haze) },
    uGlow: { value: new Color(look.glow) },
    uSunDir: { value: sunDir },
    uSunCol: { value: new Color(look.sun) },
    uMist: { value: look.mist },
  };

  const scene = new Scene();
  const camera = new PerspectiveCamera(50, 1, 1, 3000);
  const mirror = new PerspectiveCamera(50, 1, 1, 3000);
  mirror.layers.set(1); // only what the water can reflect

  const sun = new DirectionalLight(look.sun, look.sunPower);
  sun.position
    .copy(sunDir)
    .multiplyScalar(260)
    .add(new Vector3(0, 0, -110));
  sun.target.position.set(0, 0, -110);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(light ? 1024 : 2048);
  Object.assign(sun.shadow.camera, {
    left: -130,
    right: 130,
    top: 90,
    bottom: -90,
    near: 10,
    far: 620,
  });
  sun.shadow.normalBias = 0.25;
  sun.shadow.bias = -0.0006;
  const sky = new HemisphereLight(look.sky, look.bounce, look.skyPower);
  sun.layers.enable(1);
  sky.layers.enable(1);
  scene.add(sun, sun.target, sky);

  // ---- materials ----------------------------------------------------------

  /** Lambert plus what the whole scene shares: growth, wind, cloud shadows, mist. */
  function material(
    key: string,
    { sway = 0, glow = 0, rows = false, flat = false } = {},
  ) {
    const m = new MeshLambertMaterial({
      vertexColors: true,
      side: DoubleSide,
      flatShading: flat,
    });
    m.customProgramCacheKey = () => key;
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
          uniform float uT, uBuilt;
          varying vec3 vW;
          ${rows ? "attribute vec2 aRow; varying vec2 vRow;" : ""}
          float grown(vec2 at) {
            float t = clamp(uBuilt * 2.2 - min(length(at), 300.0) / 300.0 * 1.2, 0.0, 1.0);
            return t * t * (3.0 - 2.0 * t) + sin(t * 3.1416) * 0.1;
          }`,
        )
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
          #ifdef USE_INSTANCING
            vec3 root = instanceMatrix[3].xyz;
            transformed *= grown(root.xz);
            float gust = sin(uT * 1.3 + root.x * 0.11 + root.z * 0.07) + 0.5 * sin(uT * 3.1 + root.x * 0.9 + root.z);
            transformed.x += gust * ${sway.toFixed(4)} * position.y * position.y;
          #endif
          ${rows ? "vRow = aRow;" : ""}`,
        )
        .replace(
          "#include <project_vertex>",
          `#include <project_vertex>
          vec4 w4 = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            w4 = instanceMatrix * w4;
          #endif
          vW = (modelMatrix * w4).xyz;`,
        );
      s.fragmentShader = s.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
          ${HAZE}
          ${NOISE2}
          uniform float uT, uMist, uBuilt;
          uniform vec3 uSunCol;
          varying vec3 vW;
          ${rows ? "varying vec2 vRow;" : ""}`,
        )
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
          ${
            rows
              ? `
          float far = length(vW.xz);
          float patchy = noise2(vW.xz * 0.5) * 0.5 + noise2(vW.xz * vec2(0.09, 0.03)) * 0.5;
          if (vRow.y > 0.5) {
            // bulb rows: seen low over the field the flowers close into one colour
            float stripe = smoothstep(0.5, 0.16, abs(fract(vRow.x / ${ROW.toFixed(1)}) - 0.5) + noise2(vW.xz * 3.0) * 0.08);
            float closed = smoothstep(30.0, 170.0, far);
            float bloom = clamp(uBuilt * 2.2 - min(far, 300.0) / 300.0 * 1.2, 0.0, 1.0);
            vec3 soil = mix(vec3(0.085, 0.10, 0.05), vec3(0.10, 0.19, 0.055), patchy);
            diffuseColor.rgb = mix(soil, diffuseColor.rgb * (0.82 + patchy * 0.3), bloom * mix(stripe * 0.75, 0.8 + stripe * 0.2, closed));
          } else {
            diffuseColor.rgb *= 0.74 + patchy * 0.5;
          }`
              : ""
          }`,
        )
        .replace(
          "#include <opaque_fragment>",
          `
          vec3 toEye = vW - cameraPosition;
          float dist = length(toEye);
          vec3 dir = toEye / dist;
          float shade = smoothstep(0.46, 0.66, noise2(vW.xz * 0.011 + vec2(uT * 0.012, uT * 0.004)) * 0.7 + noise2(vW.xz * 0.03 + uT * 0.015) * 0.3);
          outgoingLight *= 1.0 - shade * 0.3;
          outgoingLight += diffuseColor.rgb * uSunCol * pow(max(dot(dir, uSunDir), 0.0), 3.0) * ${glow.toFixed(2)} * (1.0 - shade * 0.6);
          float lowMist = 1.0 + 1.5 * exp(-max(vW.y, 0.0) * 0.16);
          float air = 1.0 - exp(-pow(dist * uMist * lowMist, 1.25));
          outgoingLight = mix(outgoingLight, haze(dir), air);
          #include <opaque_fragment>`,
        );
      if (!flat)
        s.fragmentShader = s.fragmentShader.replace(
          "#include <normal_fragment_begin>",
          "vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;",
        );
    };
    return m;
  }

  const solid = material("solid", { flat: true });
  const ground = material("ground", { rows: true });
  const foliage = material("foliage", { sway: 0.0011, glow: 0.5 });
  const bloom = material("bloom", { sway: 0.05, glow: 0.35 });
  const blades = material("blades", { sway: 0.05, glow: 0.55 });

  // ---- sky ----------------------------------------------------------------

  const noise = new Data3DTexture(
    cloudNoise(),
    CLOUD_SIZE,
    CLOUD_SIZE,
    CLOUD_SIZE,
  );
  noise.format = RGFormat;
  noise.wrapS = noise.wrapT = noise.wrapR = RepeatWrapping;
  noise.minFilter = noise.magFilter = LinearFilter;
  noise.needsUpdate = true;

  const half = { type: HalfFloatType, depthBuffer: false };
  const skyTarget = new WebGLRenderTarget(4, 4, half);
  const waterTarget = new WebGLRenderTarget(4, 4, { type: HalfFloatType });
  const quad = new PlaneGeometry(2, 2);
  const screenVertex = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`;

  const clouds = new ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      ...u,
      uNoise: { value: noise },
      uZenith: { value: new Color(look.zenith) },
      uShade: { value: new Color(look.cloudShade) },
      uView: { value: new Vector3() }, // half width, below and above the horizon, at distance 1
      uCover: { value: look.cover },
      uDisc: { value: evening ? 1 : 0 },
    },
    vertexShader: screenVertex,
    fragmentShader: /* glsl */ `
      precision highp sampler3D;
      ${HAZE}
      uniform sampler3D uNoise;
      uniform vec3 uZenith, uShade, uSunCol, uView;
      uniform float uT, uCover, uDisc;
      varying vec2 vUv;
      const float BASE = 1.15, TOP = 2.5; // km

      float density(vec3 p, bool fine) {
        float h = (p.y - BASE) / (TOP - BASE);
        vec3 q = p * 0.155 + vec3(uT * 0.0009, 0.0, uT * 0.0003);
        float big = texture(uNoise, q).r;
        float field = texture(uNoise, vec3(q.x * 0.37, 0.31, q.z * 0.37)).r;
        float shape = smoothstep(0.0, 0.1, h) * smoothstep(1.0, 0.25, h);
        float d = big * 0.72 + field * 0.5 - (1.0 - uCover * 1.0) - (1.0 - shape) * 0.34;
        if (fine && d > 0.0) d -= (1.0 - texture(uNoise, q * 4.7).g) * 0.2 * (1.0 - smoothstep(0.0, 0.45, d));
        return clamp(d * 8.0, 0.0, 1.0);
      }

      void main() {
        float up = mix(-uView.y, uView.z, vUv.y);
        vec3 dir = normalize(vec3((vUv.x * 2.0 - 1.0) * uView.x, max(up, 0.0), -1.0));
        float s = max(dot(dir, uSunDir), 0.0);
        vec3 air = haze(dir);
        vec3 col = mix(air, uZenith, 1.0 - exp(-dir.y * 3.1));
        col += uGlow * (pow(s, 40.0) * 0.35 + uDisc * pow(s, 420.0) * 0.6);
        col = mix(col, vec3(1.0, 0.93, 0.76) * 1.25, uDisc * smoothstep(0.99935, 0.99955, s));

        if (dir.y > 0.02) {
          float t = BASE / dir.y, end = TOP / dir.y;
          float len = min(end - t, 7.0), stepLen = len / 44.0;
          float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          t += stepLen * jitter;
          float through = 1.0; vec3 lit = vec3(0.0); float depth = 0.0, weight = 0.0;
          float phase = 0.62 + 0.9 * pow(s, 6.0);
          for (int i = 0; i < 44; i++) {
            vec3 p = dir * t;
            float d = density(p, true);
            if (d > 0.01) {
              float toSun = 0.0;
              for (int k = 1; k < 5; k++) toSun += density(p + normalize(uSunDir + vec3(0.0, 0.25, 0.0)) * float(k * k) * 0.045, false) * float(2 * k - 1);
              float beam = exp(-toSun * 0.34) * 0.72 + exp(-toSun * 0.07) * 0.28;
              float h = (p.y - BASE) / (TOP - BASE);
              vec3 c = uSunCol * beam * phase * 1.22 + uShade * mix(0.62, 0.86, h);
              float a = 1.0 - exp(-d * stepLen * 11.0);
              lit += through * a * c; weight += through * a; depth += through * a * t;
              through *= 1.0 - a;
              if (through < 0.02) break;
            }
            t += stepLen;
          }
          if (weight > 0.0) {
            vec3 cloud = lit / weight;
            float away = 1.0 - exp(-pow(depth / weight / 15.0, 1.6));
            col = mix(col, mix(cloud, air, away), weight * smoothstep(0.02, 0.07, dir.y));
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const skyScene = new Scene();
  const skyQuad = new Mesh(quad, clouds);
  skyQuad.frustumCulled = false;
  skyScene.add(skyQuad);

  const backdrop = new Mesh(
    quad,
    new ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: { uSky: { value: skyTarget.texture } },
      vertexShader: screenVertex,
      // a pinch of noise keeps the long gradients free of banding
      fragmentShader: /* glsl */ `
        uniform sampler2D uSky; varying vec2 vUv;
        void main() {
          vec2 px = 0.9 / vec2(textureSize(uSky, 0));
          vec3 c = texture(uSky, vUv + px * vec2(1, 0.4)).rgb + texture(uSky, vUv + px * vec2(-0.4, 1)).rgb
            + texture(uSky, vUv - px * vec2(1, 0.4)).rgb + texture(uSky, vUv - px * vec2(-0.4, 1)).rgb;
          gl_FragColor = vec4(c * 0.25, 1.0);
          #include <colorspace_fragment>
          gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
        }`,
    }),
  );
  backdrop.frustumCulled = false;
  backdrop.renderOrder = -1;
  backdrop.layers.enable(1);
  scene.add(backdrop);

  // ---- water --------------------------------------------------------------

  const water = new ShaderMaterial({
    uniforms: {
      ...u,
      uMirror: { value: waterTarget.texture },
      uDeep: { value: new Color(look.water) },
      uSize: { value: new Vector2(1, 1) },
      uLine: { value: 0.2 }, // the horizon, from the bottom of the picture
    },
    vertexShader: /* glsl */ `varying vec3 vW; void main() { vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
    fragmentShader: /* glsl */ `
      ${HAZE}
      ${NOISE2}
      uniform sampler2D uMirror; uniform vec3 uDeep, uSunCol; uniform vec2 uSize; uniform float uLine, uT, uMist;
      varying vec3 vW;
      void main() {
        vec3 toEye = vW - cameraPosition; float dist = length(toEye); vec3 dir = toEye / dist;
        vec2 p = vW.xz * vec2(0.9, 0.5);
        float a = noise2(p + vec2(uT * 0.22, uT * 0.35)) + 0.5 * noise2(p * 2.7 - vec2(uT * 0.5, uT * 0.2));
        float b = noise2(p.yx * 1.3 + vec2(uT * 0.3, -uT * 0.25)) + 0.5 * noise2(p.yx * 3.1 + uT * 0.4);
        vec2 ripple = (vec2(a, b) - 0.75) * smoothstep(400.0, 10.0, dist);
        vec2 uv = gl_FragCoord.xy / uSize;
        uv.y = 2.0 * uLine - uv.y;
        uv += ripple * vec2(0.012, 0.035);
        vec3 seen = texture(uMirror, clamp(uv, vec2(0.002, uLine + 0.002), vec2(0.998))).rgb;
        float steep = pow(1.0 - clamp(-dir.y, 0.0, 1.0), 3.0);
        vec3 col = mix(uDeep, seen, 0.34 + 0.6 * steep);
        vec3 n = normalize(vec3(ripple.x * 0.5, 1.0, ripple.y * 0.5));
        col += uSunCol * pow(max(dot(reflect(dir, n), uSunDir), 0.0), 260.0) * 1.6;
        col = mix(col, haze(dir), 1.0 - exp(-pow(dist * uMist * 2.0, 1.25)));
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const surface = new Mesh(new PlaneGeometry(2400, 2700), water);
  surface.rotation.x = -Math.PI / 2;
  surface.position.set(0, -0.75, -1300);
  scene.add(surface);

  // ---- land ---------------------------------------------------------------

  type Field = { x0: number; z0: number; z1: number; bloom?: string };
  const fields: Field[] = [];
  {
    const pos: number[] = [];
    const nor: number[] = [];
    const col: number[] = [];
    const row: number[] = [];
    const c = new Color();
    const strip = (
      [xa, ya, xb, yb]: number[],
      z0: number,
      z1: number,
      colour: string,
      bulbs = 0,
    ) => {
      if (xa > xb) [xa, ya, xb, yb] = [xb, yb, xa, ya];
      const n = new Vector3(ya - yb, xb - xa, 0).normalize();
      c.set(colour);
      for (const [x, y, z] of [
        [xa, ya, z0],
        [xb, yb, z0],
        [xa, ya, z1],
        [xb, yb, z0],
        [xb, yb, z1],
        [xa, ya, z1],
      ]) {
        pos.push(x, y, z);
        nor.push(n.x, n.y, n.z);
        col.push(c.r, c.g, c.b);
        row.push(x - xa, bulbs);
      }
    };
    const plan = ["blue", "", "white", "blue", "lilac", "", "blue"] as const;
    for (const side of [-1, 1])
      for (let i = 0; i < 16; i++) {
        const inner = CANAL + BANK + i * PITCH;
        const outer = i === 15 ? 1200 : inner + FIELD;
        strip(
          [side * (inner - BANK), -0.9, side * inner, 0],
          BANDS[0],
          -2600,
          "#6f9150",
        );
        if (i < 15)
          strip(
            [side * outer, 0, side * (outer + BANK), -0.9],
            BANDS[0],
            -2600,
            "#6f9150",
          );
        for (let j = 0; j < BANDS.length - 1; j++) {
          const z0 = BANDS[j];
          const z1 = BANDS[j + 1] + 4;
          const kind =
            i === 15 ? "" : plan[(i * 3 + j * 2 + (side > 0 ? 2 : 0)) % 7];
          const colour = kind ? BLOOM[kind] : GRASS[Math.floor(rnd() * 3)];
          strip(
            [side * inner, 0, side * outer, 0],
            z0,
            z1,
            colour,
            kind ? 1 : 0,
          );
          strip([side * inner, 0, side * outer, 0], z1, z1 - 4, GRASS[0]);
          fields.push({
            x0: Math.min(side * inner, side * outer),
            z0,
            z1,
            bloom: kind ? colour : undefined,
          });
        }
      }
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute("normal", new BufferAttribute(new Float32Array(nor), 3));
    g.setAttribute("color", new BufferAttribute(new Float32Array(col), 3));
    g.setAttribute("aRow", new BufferAttribute(new Float32Array(row), 2));
    const mesh = new Mesh(g, ground);
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // ---- things that stand on it -------------------------------------------

  type Spot = {
    x: number;
    y?: number;
    z: number;
    s: number;
    wide?: number;
    colour: string;
  };
  function plant(
    geometry: BufferGeometry,
    m: MeshLambertMaterial,
    spots: Spot[],
    { shadow = false, reflect = false } = {},
  ) {
    const mesh = new InstancedMesh(geometry, m, spots.length);
    const o = new Object3D();
    const c = new Color();
    spots.forEach((p, i) => {
      o.position.set(p.x, p.y ?? 0, p.z);
      o.rotation.y = rnd() * 6.28;
      o.scale.set(p.s * (p.wide ?? 1), p.s, p.s * (p.wide ?? 1));
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      const v = 0.86 + rnd() * 0.28;
      mesh.setColorAt(i, c.set(p.colour).multiplyScalar(v));
    });
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    if (reflect) mesh.layers.enable(1);
    scene.add(mesh);
  }

  const thin = light ? 1.7 : 1; // fewer plants on small screens
  const spikes: Spot[] = [];
  const leaves: Spot[] = [];
  const grass: Spot[] = [];
  const reeds: Spot[] = [];
  const inView = (x: number, z: number) => Math.abs(x) < -z * 0.8 + 12;
  for (const f of fields) {
    if (f.z0 < -260) continue;
    if (f.bloom) {
      for (let r = 0; r < FIELD / ROW; r++) {
        const x = f.x0 + (r + 0.5) * ROW;
        for (let z = Math.min(f.z0, -9); z > Math.max(f.z1, -230);) {
          const gap = Math.max(0.55, -z * 0.016) * thin;
          z -= gap;
          if (!inView(x, z)) continue;
          const spot = {
            x: x + (rnd() - 0.5) * 0.25,
            z: z + (rnd() - 0.5) * gap,
            s: 0.95 + rnd() * 0.3,
            wide: Math.min(1.5, 0.95 + gap * 0.16),
          };
          spikes.push({ ...spot, colour: f.bloom });
          if (z > -90) leaves.push({ ...spot, colour: "#86b45c" });
        }
      }
    } else {
      for (let i = 0; i < 2600 / thin; i++) {
        const z = -9 - rnd() ** 1.8 * 170;
        const x = f.x0 + rnd() * FIELD;
        if (z > f.z0 || z < f.z1 || !inView(x, z)) continue;
        grass.push({
          x,
          z,
          s: 0.5 + rnd() * 0.5,
          wide: 1.5,
          colour: GRASS[Math.floor(rnd() * 3)],
        });
      }
    }
  }
  for (const side of [-1, 1])
    for (let i = 0; i < 5; i++)
      for (const edge of [
        CANAL + 0.5 + i * PITCH,
        CANAL + BANK * 1.6 + FIELD + i * PITCH,
      ])
        for (let z = -9; z > -260; z -= Math.max(0.5, -z * 0.012) * thin) {
          const x = side * (edge + (rnd() - 0.5) * 1.1);
          if (!inView(x, z) || noiseGap(edge * side, z)) continue;
          reeds.push({
            x,
            y: -0.75,
            z: z + rnd(),
            s: 0.6 + rnd() * 0.7,
            colour: rnd() > 0.35 ? "#8fae62" : "#c2b580",
          });
        }
  function noiseGap(a: number, z: number) {
    return Math.sin(z * 0.11 + a) + Math.sin(z * 0.043 + a * 2) > 0.9;
  }
  plant(flowers(), bloom, spikes);
  plant(tuft(7, 0.5, 0.8), blades, leaves);
  plant(tuft(7, 0.55, 1.2), blades, grass);
  plant(tuft(9, 1.9, 0.9), blades, reeds, { reflect: true });

  // A road lined with poplars on the left, loose groups elsewhere
  const poplars: Spot[] = [];
  const willows: Spot[] = [];
  const road = -(CANAL + BANK + PITCH - BANK - DITCH / 2 - 1.5);
  for (let z = -96; z > -560; z -= 10.5 + rnd() * 2)
    poplars.push({
      x: road - PITCH + rnd(),
      z,
      s: 0.88 + rnd() * 0.3,
      colour: "#ffffff",
    });
  for (const [x, z, n] of [
    [150, -330, 9],
    [-205, -300, 8],
    [70, -520, 12],
    [-60, -640, 14],
    [250, -480, 10],
  ])
    for (let i = 0; i < n; i++)
      poplars.push({
        x: x + (rnd() - 0.5) * 60,
        z: z + (rnd() - 0.5) * 40,
        s: 0.7 + rnd() * 0.5,
        colour: "#ffffff",
      });
  for (let z = -118; z > -460; z -= 24 + rnd() * 16)
    willows.push({
      x: CANAL + BANK + 1.2,
      z,
      s: 0.8 + rnd() * 0.35,
      colour: "#eefbd8",
    });
  for (let i = 0; i < 90; i++)
    willows.push({
      x: (rnd() - 0.5) * 1300,
      z: -560 - rnd() * 380,
      s: 1.5 + rnd() * 1.6,
      colour: "#d8ecc8",
    });
  plant(poplar(), foliage, poplars, { shadow: true, reflect: true });
  plant(willow(), foliage, willows, { shadow: true, reflect: true });

  const rising: Object3D[] = [];
  const put = (g: BufferGeometry, parent: Object3D = scene) => {
    const mesh = new Mesh(g, solid);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.layers.enable(1);
    parent.add(mesh);
    return mesh;
  };
  const parts = mill();
  const windmill = new Group();
  windmill.position.set(0, 0, -millFar);
  windmill.rotation.y = -0.5;
  put(parts.body, windmill);
  const sails = put(parts.sails, windmill);
  sails.position.set(0, 14.8, 3.9);
  scene.add(windmill);
  rising.push(windmill);

  const yard = farm();
  for (const [x, z, turn] of [
    [-104, -235, 0.5],
    [112, -300, -0.7],
    [-230, -420, 1.2],
  ]) {
    const g = new Group();
    g.position.set(x, 0, z);
    g.rotation.y = turn;
    put(yard.house, g);
    if (evening) {
      const panes = put(yard.panes, g);
      panes.material = solid.clone();
      panes.material.onBeforeCompile = solid.onBeforeCompile;
      panes.material.customProgramCacheKey = solid.customProgramCacheKey;
      panes.material.emissive.set("#ffc46b");
      panes.material.emissiveIntensity = 1.6;
    }
    scene.add(g);
    rising.push(g);
  }
  const tower = put(church());
  tower.position.set(-150, 0, -800);
  rising.push(tower);

  const wind = turbine();
  const rotors: Mesh[] = [];
  for (const [x, z] of [
    [250, -900],
    [350, -1000],
    [460, -1110],
    [-520, -1050],
    [-420, -1150],
  ]) {
    const g = new Group();
    g.position.set(x, 0, z);
    put(wind.tower, g);
    const r = put(wind.rotor, g);
    r.position.set(0, 85, 3.6);
    r.rotation.z = x;
    rotors.push(r);
    scene.add(g);
    rising.push(g);
  }

  // Geese in a loose V
  const flock = new Group();
  const wing = new BufferGeometry();
  wing.setAttribute(
    "position",
    new BufferAttribute(
      new Float32Array([
        0, 0, -0.5, -1.5, 0, 0.1, 0, 0, 0.4, 0, 0, -0.5, 1.5, 0, 0.1, 0, 0, 0.4,
        -0.12, 0, 0, 0.12, 0, 0, 0, 0.02, -1.3,
      ]),
      3,
    ),
  );
  const geese = new InstancedMesh(
    wing,
    new ShaderMaterial({
      side: DoubleSide,
      uniforms: { ...u, uBody: { value: new Color("#2b3f68") } },
      vertexShader: /* glsl */ `uniform float uT; varying vec3 vW; void main() {
        vec3 p = position; float i = instanceMatrix[3].x;
        p.y += abs(p.x) * sin(uT * 6.5 + i * 1.7) * 0.55;
        vW = (modelMatrix * instanceMatrix * vec4(p, 1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
      fragmentShader: /* glsl */ `${HAZE} uniform vec3 uBody; varying vec3 vW; void main() {
        vec3 d = vW - cameraPosition;
        gl_FragColor = vec4(mix(uBody, haze(normalize(d)), 0.25), 1.0);
        #include <colorspace_fragment>
      }`,
    }),
    11,
  );
  for (let i = 0; i < 11; i++) {
    const arm = Math.ceil(i / 2) * (i % 2 ? 1 : -1);
    geese.setMatrixAt(
      i,
      new Matrix4().makeTranslation(
        arm * 2.7 + rnd(),
        rnd() * 0.8,
        Math.abs(arm) * 2.5 + rnd(),
      ),
    );
  }
  geese.frustumCulled = false;
  flock.add(geese);
  scene.add(flock);

  // ---- picture ------------------------------------------------------------

  let shadowsDrawn = false;
  let frames = 0;

  return {
    resize(w: number, h: number, ratio: number) {
      // Enough pixels to look sharp, capped so a large screen stays smooth
      const scale = Math.min(ratio, 1.5, Math.sqrt(2.6e6 / (w * h)));
      renderer.setPixelRatio(scale);
      renderer.setSize(w, h, false);
      const below = Math.min(land, h * 0.42);
      const focal = Math.max(w * 0.85, 640); // CSS pixels
      const above = h - below;
      const full = 2 * Math.max(above, below);
      for (const c of [camera, mirror]) {
        c.fov = (Math.atan(full / 2 / focal) * 360) / Math.PI;
        c.aspect = w / full;
        c.setViewOffset(w, full, 0, full / 2 - above, w, h);
      }
      clouds.uniforms.uView.value.set(
        w / 2 / focal,
        below / focal,
        above / focal,
      );
      const buffer = renderer.getDrawingBufferSize(new Vector2());
      water.uniforms.uSize.value.copy(buffer);
      water.uniforms.uLine.value = below / h;
      const soft = light ? 0.5 : 0.6;
      skyTarget.setSize(Math.ceil(w * soft), Math.ceil(h * soft));
      waterTarget.setSize(Math.ceil(w * 0.6), Math.ceil(h * 0.6));
      windmill.position.x = ((millAt * w) / focal) * millFar;
      shadowsDrawn = false;
      frames = 0;
    },

    /** `built` runs from 0 to 1 while the polder grows. `x` and `y` move the camera. */
    draw(t: number, built: number, x: number, y: number) {
      for (const o of rising) o.scale.y = 1;
      if (!shadowsDrawn) {
        scene.updateMatrixWorld();
        renderer.shadowMap.needsUpdate = true;
        shadowsDrawn = true;
        u.uBuilt.value = 1;
        renderer.render(scene, camera); // full-size shadows, once
      }
      u.uT.value = t;
      u.uBuilt.value = built;
      sun.shadow.intensity = built ** 3;
      for (const o of rising) {
        const far = Math.min(1, -o.position.z / 900);
        const p = Math.min(1, Math.max(0, built * 1.8 - far * 0.8));
        o.scale.y = Math.max(0.001, p * p * (3 - 2 * p));
      }
      sails.rotation.z = 0.5 - t * 0.42;
      rotors.forEach(
        (r, i) => (r.rotation.z = i * 1.3 - t * (0.55 + i * 0.04)),
      );
      const path = (t * 5 + 90) % 420;
      flock.position.set(210 - path, 47 + Math.sin(t * 0.2) * 3, -165);
      flock.rotation.y = 1.45;

      camera.position.set(x, y, 0);
      mirror.position.set(x, -y - 1.5, 0); // the same eye, seen from under the water
      if (frames++ % 3 === 0) {
        renderer.setRenderTarget(skyTarget);
        renderer.render(skyScene, camera);
      }
      renderer.setRenderTarget(waterTarget);
      renderer.render(scene, mirror);
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
    },

    dispose() {
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
