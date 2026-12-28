import * as THREE from "three";

/** Everything here is taken from logo.png. */
export const TINT = {
  sky: 0x95d4f6,
  cyan: 0x27a5de,
  steel: 0x7aaad3,
  violet: 0x574a8e,
  lilac: 0xa08fc6,
  orchid: 0xab7eb7,
  night: 0x211a42,
  white: 0xffffff,
} as const;

export const TAU = Math.PI * 2;
export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const ramp = (v: number, from: number, to: number) => smooth(clamp((v - from) / (to - from)));
export const lerp = THREE.MathUtils.lerp;
/** Stable pseudo-random number in [0,1). */
export const rnd = (i: number, k = 0) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
/** Roughly normal, centred on 0. */
export const bell = (i: number, k = 0) => (rnd(i, k) + rnd(i, k + 1) + rnd(i, k + 2) - 1.5) / 0.75;
export const onSphere = (i: number, n: number) => {
  const y = 1 - ((i + 0.5) / n) * 2;
  const r = Math.sqrt(1 - y * y);
  const a = i * 2.39996;
  return new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
};

/** Shared by every material: the clock, and pixels per unit at distance one. */
export const lens = {
  uTime: { value: 0 },
  uPx: { value: 1 },
  uFocus: { value: 6 },
};

/** Light adds to what is behind it and never hides it. */
export const ADD = {
  transparent: true,
  depthWrite: false,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
} as const;

/* ---------- Atoms ---------- */

/** A growing list of atoms: position, radius, colour and self-illumination. */
export class Atoms {
  p: number[] = [];
  r: number[] = [];
  c: number[] = [];
  g: number[] = [];
  private tint = new THREE.Color();
  add(x: number, y: number, z: number, r: number, hex: number, vary = 0.1, glow = 0) {
    const k = 1 + (rnd(this.r.length, 9) - 0.5) * 2 * vary;
    this.tint.setHex(hex);
    this.p.push(x, y, z);
    this.r.push(r);
    this.c.push(this.tint.r * k, this.tint.g * k, this.tint.b * k);
    this.g.push(glow);
  }
  /**
   * Bake how buried each atom is, and which way is out. This is what makes
   * thousands of spheres read as one solid molecule.
   */
  build(reach: number, crowd = 16) {
    const { p, r } = this;
    const n = r.length;
    const cells = new Map<number, number[]>();
    const cell = (v: number) => Math.floor(v / reach) + 512;
    const key = (x: number, y: number, z: number) => x * 1048576 + y * 1024 + z;
    for (let i = 0; i < n; i++) {
      const k = key(cell(p[i * 3]), cell(p[i * 3 + 1]), cell(p[i * 3 + 2]));
      const list = cells.get(k);
      if (list) list.push(i);
      else cells.set(k, [i]);
    }
    const out = new Float32Array(n * 3);
    const ao = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const [x, y, z] = [p[i * 3], p[i * 3 + 1], p[i * 3 + 2]];
      let near = 0;
      let [ox, oy, oz] = [0, 0, 0];
      const [cx, cy, cz] = [cell(x), cell(y), cell(z)];
      for (let a = -1; a <= 1; a++)
        for (let b = -1; b <= 1; b++)
          for (let c = -1; c <= 1; c++)
            for (const j of cells.get(key(cx + a, cy + b, cz + c)) ?? []) {
              if (j === i) continue;
              const [dx, dy, dz] = [x - p[j * 3], y - p[j * 3 + 1], z - p[j * 3 + 2]];
              const d = Math.hypot(dx, dy, dz);
              if (d > reach) continue;
              const w = 1 - d / reach;
              near += w;
              ox += dx * w;
              oy += dy * w;
              oz += dz * w;
            }
      const len = Math.hypot(ox, oy, oz) || 1;
      const lean = Math.min(1, len / (near * reach * 0.3 + 1e-6));
      out.set([ox / len, oy / len, oz / len], i * 3);
      ao[i] = clamp(1.12 - (near / crowd) * (1.25 - lean * 0.6), 0.1, 1);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
    geo.setAttribute("aR", new THREE.Float32BufferAttribute(r, 1));
    geo.setAttribute("aGlow", new THREE.Float32BufferAttribute(this.g, 1));
    geo.setAttribute("aOut", new THREE.BufferAttribute(out, 3));
    geo.setAttribute("aAo", new THREE.BufferAttribute(ao, 1));
    return geo;
  }
}

/** Each atom is one point, shaded as a true sphere with its own depth. */
export const atomMaterial = (glow = 1) =>
  new THREE.ShaderMaterial({
    uniforms: { ...lens, uGlow: { value: glow } },
    alphaToCoverage: true,
    vertexShader: /* glsl */ `
      attribute vec3 color; attribute vec3 aOut;
      attribute float aR; attribute float aAo; attribute float aGlow;
      uniform float uTime; uniform float uPx;
      varying vec3 vTint; varying vec3 vOut; varying float vAo; varying float vGlow;
      varying float vR; varying float vZ; varying float vPix; varying float vSeed;
      void main() {
        float id = float(gl_VertexID);
        // thermal motion: small, fast, never in step
        vec3 p = position + aR * 0.16 * vec3(sin(uTime * 3.1 + id * 1.7), sin(uTime * 2.7 + id * 2.3), sin(uTime * 3.4 + id * 0.9));
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vSeed = fract(id * 0.618) * 40.0;
        vR = aR * 1.16 * length(modelViewMatrix[0].xyz);
        vZ = mv.z;
        vOut = normalize(mat3(modelViewMatrix) * aOut);
        vTint = color; vAo = aAo; vGlow = aGlow;
        gl_Position = projectionMatrix * mv;
        gl_PointSize = max(1.5, 2.0 * vR * uPx / max(0.2, -mv.z));
        vPix = gl_PointSize * 0.5;
      }`,
    fragmentShader: /* glsl */ `
      uniform mat4 projectionMatrix; uniform float uGlow; uniform float uFocus;
      varying vec3 vTint; varying vec3 vOut; varying float vAo; varying float vGlow;
      varying float vR; varying float vZ; varying float vPix; varying float vSeed;
      void main() {
        vec2 c = vec2(gl_PointCoord.x * 2.0 - 1.0, 1.0 - gl_PointCoord.y * 2.0);
        float d = length(c);
        float edge = clamp((1.0 - d) * vPix + 0.5, 0.0, 1.0);
        if (edge < 0.02) discard;
        float nz = sqrt(max(0.0, 1.0 - d * d));
        float z = vZ + nz * vR;
        gl_FragDepth = clamp((projectionMatrix[2][2] * z + projectionMatrix[3][2]) / -z * 0.5 + 0.5, 0.0, 1.0);
        vec3 fine = vec3(c, nz);
        // uneven, protein-like surface instead of polished balls
        vec2 q = c * 2.1 + vSeed;
        vec3 rough = vec3(sin(q.x * 2.3 + sin(q.y * 3.1)), sin(q.y * 2.7 + sin(q.x * 2.2)), 0.0) * 0.08;
        // light the molecule as a body first, the atom second
        vec3 n = normalize(mix(fine, vOut, 0.66) + rough);
        float key = max(0.0, (dot(n, normalize(vec3(-0.55, 0.65, 0.5))) + 0.25) / 1.25);
        float fill = max(0.0, dot(n, normalize(vec3(0.7, -0.35, 0.45))));
        float graze = pow(1.0 - max(0.0, n.z), 2.5);
        float back = graze * max(0.0, dot(n, normalize(vec3(0.75, 0.45, -0.4))) + 0.25);
        float ao = vAo * vAo;
        vec3 col = vTint * (0.2 + key * key * 1.55 + fill * 0.3) * mix(vec3(0.34, 0.3, 0.52), vec3(1.0), ao);
        // light leaking through thin parts
        col += vTint * vTint * vec3(1.15, 0.85, 1.1) * graze * 0.26 * vAo;
        col += vec3(0.36, 0.68, 0.95) * back * 0.45 * vAo;
        vec3 h = normalize(vec3(-0.55, 0.65, 0.5) + vec3(0.0, 0.0, 1.0));
        col += vec3(0.75, 0.86, 1.0) * pow(max(0.0, dot(mix(fine, n, 0.4), h)), 26.0) * 0.05 * ao;
        col += vTint * vGlow * uGlow * (0.5 + 0.7 * nz);
        // the medium swallows distance
        float far = smoothstep(0.4, 4.5, -vZ - uFocus);
        col = mix(col, vec3(0.62, 0.84, 1.35), far * 0.6);
        gl_FragColor = vec4(col, edge);
      }`,
  });

export const points = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
  const mesh = new THREE.Points(geo, mat);
  mesh.frustumCulled = false;
  return mesh;
};

/* ---------- DNA ---------- */

/**
 * B-form DNA from published geometry: base atoms in the standard reference
 * frame, backbone from the fibre-diffraction model. Units are angstroms.
 */
const BASE = {
  A: "N-1.291,4.498 C.024,4.897 N.877,3.902 C.071,2.771 C.369,1.398 N1.611,.909 N-.668,.532 C-1.912,1.023 N-2.32,2.29 C-1.267,3.124",
  T: "N-1.284,4.5 C-1.462,3.135 O-2.562,2.608 N-.298,2.407 C.994,2.897 O1.944,2.119 C1.106,4.338 C2.466,4.961 C-.024,5.057",
  G: "N-1.289,4.551 C.023,4.962 N.87,3.969 C.071,2.833 C.424,1.46 O1.554,.955 N-.7,.641 C-1.999,1.087 N-2.949,.139 N-2.342,2.364 C-1.265,3.177",
  C: "N-1.285,4.542 C-1.472,3.158 O-2.628,2.709 N-.391,2.344 C.837,2.868 N1.875,2.027 C1.056,4.275 C-.023,5.068",
};
const bases = Object.fromEntries(
  Object.entries(BASE).map(([k, text]) => [
    k,
    text.split(" ").map((a) => {
      const [x, y] = a.slice(1).split(",").map(Number);
      return { el: a[0], x, y };
    }),
  ]),
) as Record<keyof typeof BASE, { el: string; x: number; y: number }[]>;
const BACKBONE = [
  ["P", 8.91, 95.2, 2.08], ["O", 10.2, 91.1, 1.86], ["O", 8.82, 103.3, 3.29], ["O", 7.73, 88, 1.83],
  ["C", 7.7, 79.8, 2.77], ["C", 7.59, 69.9, 2.04], ["O", 6.22, 66, 1.83], ["C", 8.2, 69.9, 0.64],
  ["O", 8.75, 79.5, 0.05], ["C", 7.04, 73.2, -0.24], ["C", 5.86, 67.4, 0.47],
] as const;
const SIZE: Record<string, number> = { P: 1.9, O: 1.5, N: 1.55, C: 1.72 };
const RISE = 3.38;
const TWIST = (36 * Math.PI) / 180;

/** Atoms for `pairs` base pairs along y, `k` units per angstrom, centred. */
export function dna(atoms: Atoms, pairs: number, k: number, mark?: [number, number]) {
  for (let i = 0; i < pairs; i++) {
    const kind = (["A", "T", "G", "C"] as const)[Math.floor(rnd(i, 7) * 4)];
    const mate = { A: "T", T: "A", G: "C", C: "G" }[kind] as keyof typeof BASE;
    const u = (i + 0.5) / pairs;
    const odd = !!mark && u > mark[0] && u < mark[1];
    const turn = i * TWIST;
    const lift = (i - (pairs - 1) / 2) * RISE;
    const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
    const place = (x: number, y: number, z: number, el: string, hex: number) =>
      atoms.add(
        (x * cos - y * sin) * k,
        (z + lift) * k,
        -(x * sin + y * cos) * k,
        SIZE[el] * k,
        odd ? (el === "P" || el === "O" ? 0xc79bd2 : 0x9f72ab) : hex,
        0.12,
        odd ? 0.32 : 0,
      );
    for (const side of [1, -1]) {
      for (const [el, r, deg, z] of BACKBONE) {
        const a = (deg * Math.PI) / 180;
        const hex = side > 0
          ? el === "P" ? 0x8fb8cf : el === "O" ? 0x5f97ba : 0x3a6f98
          : el === "P" ? 0xa49bc9 : el === "O" ? 0x7a6eab : TINT.violet;
        place(-r * Math.cos(a), r * Math.sin(a) * side, -z * side, el, hex);
      }
      for (const { el, x, y } of bases[side > 0 ? kind : mate])
        place(x, y * side, 0, el, el === "C" ? 0x8b95b8 : el === "N" ? 0x6f8fc4 : 0xa79bcb);
    }
  }
}

/* ---------- Light ---------- */

export interface Mote {
  a: THREE.Vector3;
  /** Where it goes as uMorph runs 0 to 1. */
  b?: THREE.Vector3;
  r: number;
  hex: number;
  delay?: number;
}
/** Points of light: fluorescence, data, dust. They carry their own lens blur. */
export function motes(list: Mote[], { gain = 1, twinkle = 0.3, arc = 0, loop = 0 } = {}) {
  const geo = new THREE.BufferGeometry();
  const flat = (pick: (m: Mote) => number[], size: number) =>
    new THREE.Float32BufferAttribute(list.flatMap(pick), size);
  const tint = new THREE.Color();
  geo.setAttribute("position", flat((m) => m.a.toArray(), 3));
  geo.setAttribute("aTo", flat((m) => (m.b ?? m.a).toArray(), 3));
  geo.setAttribute("color", flat((m) => tint.setHex(m.hex).toArray(), 3));
  geo.setAttribute("aR", flat((m) => [m.r], 1));
  geo.setAttribute("aDelay", flat((m) => [m.delay ?? 0], 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      ...lens,
      uMorph: { value: 0 },
      uGain: { value: gain },
      uTwinkle: { value: twinkle },
      uArc: { value: arc },
      uLoop: { value: loop },
    },
    ...ADD,
    vertexShader: /* glsl */ `
      attribute vec3 aTo; attribute vec3 color; attribute float aR; attribute float aDelay;
      uniform float uTime; uniform float uPx; uniform float uMorph; uniform float uArc;
      uniform float uLoop; uniform float uTwinkle; uniform float uFocus;
      varying vec3 vTint; varying float vA; varying float vSoft;
      void main() {
        float id = float(gl_VertexID);
        float m = uLoop > 0.0 ? fract(uTime * uLoop + aDelay) : smoothstep(aDelay * 0.55, aDelay * 0.55 + 0.45, uMorph);
        vec3 p = mix(position, aTo, m);
        float air = sin(m * 3.14159);
        p.y += air * uArc;
        if (uLoop == 0.0) p += air * 0.16 * vec3(sin(id * 1.3), cos(id * 2.1), sin(id * 0.7));
        p += 0.006 * vec3(sin(uTime * 0.6 + id), cos(uTime * 0.5 + id * 1.4), 0.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float r = aR * length(modelViewMatrix[0].xyz) * uPx / max(0.3, -mv.z);
        float blur = min(20.0, max(0.0, abs(-mv.z - uFocus) - 0.7) * 0.011 * uPx);
        gl_PointSize = max(1.6, (r + blur) * 2.0);
        vSoft = blur / (r + blur);
        vA = (r * r) / ((r + blur) * (r + blur) * 0.55 + r * r * 0.45);
        vA *= 1.0 - uTwinkle * (0.5 + 0.5 * sin(uTime * (0.8 + fract(id * 0.37) * 2.0) + id * 2.4));
        vA *= 1.0 - smoothstep(0.8, 4.2, -mv.z - uFocus) * 0.92;
        if (uLoop > 0.0) vA *= min(1.0, air * 2.5);
        vTint = color;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uGain; varying vec3 vTint; varying float vA; varying float vSoft;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float core = exp(-d * d * 5.0) + 0.6 * exp(-d * d * 22.0);
        float disc = smoothstep(1.0, 0.82, d) * (0.45 + 0.25 * d);
        float a = mix(core, disc, vSoft) * vA * smoothstep(1.0, 0.9, d);
        gl_FragColor = vec4(vTint * a * uGain, 0.0);
      }`,
  });
  return points(geo, mat);
}
export const dial = (o: THREE.Points, name: string, v: number) => {
  (o.material as THREE.ShaderMaterial).uniforms[name].value = v;
};

/** Glowing filament, for curves, rings and links. */
export const light = (hex: number, gain = 1) =>
  new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(gain), ...ADD });
/** The logo's O, drawn in light. */
export const halo = (r: number, thick = 0.0045, gain = 1.1) =>
  new THREE.Mesh(new THREE.TorusGeometry(r, thick, 12, 140), light(0xc08fce, gain));

/** Radiograph: density gathers where the surface turns away, as in cortical bone. */
export const xray = (hex: number, gain: number, base: number, power: number, grainy = 0) =>
  new THREE.ShaderMaterial({
    uniforms: {
      uTint: { value: new THREE.Color(hex) }, uGain: { value: gain }, uBase: { value: base },
      uPower: { value: power }, uGrain: { value: grainy },
    },
    ...ADD,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalMatrix * normal; vV = -mv.xyz; vP = position;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uTint; uniform float uGain; uniform float uBase; uniform float uPower; uniform float uGrain;
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5); }
      float noise(vec3 p) {
        vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
      }
      void main() {
        float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), uPower);
        // spongy bone: fine struts within
        float struts = noise(vP * vec3(46.0, 22.0, 46.0)) * 0.6 + noise(vP * 14.0) * 0.4;
        float a = uBase * mix(1.0, struts * 1.7, uGrain) + rim * uGain * mix(1.0, 0.7 + struts * 0.6, uGrain);
        gl_FragColor = vec4(uTint * a, 0.0);
      }`,
  });

/** Round body swept along a path with changing radius; `flat` squashes it in depth. */
export function limb(path: [number, number, number][], flat = 1, closed = false) {
  const curve = new THREE.CatmullRomCurve3(path.map(([x, y]) => new THREE.Vector3(x, y, 0)), closed);
  const radii = new THREE.CatmullRomCurve3(path.map(([, , r], i) => new THREE.Vector3(i, r, 0)), closed);
  const L = 96;
  const W = 32;
  const pos: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= L; i++) {
    const t = i / L;
    const c = curve.getPoint(t);
    const d = curve.getTangent(t);
    const r = radii.getPoint(t).y * (closed ? 1 : Math.sqrt(Math.min(1, Math.min(t, 1 - t) * 14)));
    for (let j = 0; j <= W; j++) {
      const a = (j / W) * TAU;
      pos.push(c.x - d.y * Math.cos(a) * r, c.y + d.x * Math.cos(a) * r, Math.sin(a) * r * flat);
      if (i < L && j < W) {
        const q = i * (W + 1) + j;
        index.push(q, q + W + 1, q + 1, q + 1, q + W + 1, q + W + 2);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(index);
  geo.computeVertexNormals();
  return geo;
}
