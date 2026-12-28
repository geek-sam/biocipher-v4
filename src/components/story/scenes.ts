import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { AI_STEP } from "./script";
import {
  ADD, Atoms, TAU, TINT, atomMaterial, bell, clamp, dial, dna, halo, lerp, light, limb, motes, onSphere,
  points, ramp, rnd, xray, type Mote,
} from "./matter";

/**
 * One real subject per story step. Unit space is roughly [-1, 1] with y up.
 * The orchid ring from the logo always marks the thing being looked for.
 */
export interface Frame {
  time: number;
  /** Which step of the story is showing. */
  step: number;
  /** 0 to 1 as the scene plays itself through, then holds at 1. */
  p: number;
  still: boolean;
  aiView: boolean | null;
  audience: "clinician" | "patient";
}
export interface Label {
  text: string;
  at: THREE.Vector3;
  ink: "blue" | "orchid" | "grey";
}
export interface Scene {
  root: THREE.Group;
  update: (f: Frame) => void;
  /** Positions are local to root. */
  labels?: (f: Frame) => Label[];
}
type Builder = () => Scene;

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

const css = (hex: number) => `#${hex.toString(16).padStart(6, "0")}`;
const sheet = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
};

/* ---------- Chapter 1: the code of life ---------- */

/** One surface spike: three twisted chains opening into a lobed head. */
function spike(atoms: Atoms, dir: THREE.Vector3, r: number, k: number, seed: number) {
  const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), dir);
  const lean = new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd(seed, 1) - 0.5) * 0.5, rnd(seed, 2) * TAU, (rnd(seed, 3) - 0.5) * 0.5));
  const at = V();
  const N = 170;
  for (let i = 0; i < N; i++) {
    const chain = i % 3;
    const u = Math.floor(i / 3) / (N / 3);
    const a = (chain / 3) * TAU + u * 2.6;
    let h: number;
    let w: number;
    let puff: number;
    if (u < 0.22) {
      h = u * 1.75;
      w = 0.035;
      puff = 0.02;
    } else {
      const t = (u - 0.22) / 0.78;
      h = 0.36 + rnd(i, 4) * 0.5;
      w = 0.12 + 0.11 * Math.sin(((h - 0.36) / 0.5) * 2.5) + 0.02 * t;
      puff = 0.16;
    }
    at.set(Math.cos(a) * w + bell(i + seed, 5) * puff * 0.5, h, Math.sin(a) * w + bell(i + seed, 8) * puff * 0.5)
      .multiplyScalar(k).applyQuaternion(lean).applyQuaternion(q).addScaledVector(dir, r);
    const tip = clamp((h - 0.3) / 0.55);
    atoms.add(at.x, at.y, at.z, k * (0.05 + rnd(i, 6) * 0.012), rnd(i, 7) > 0.94 ? 0xb9b4d4 : tip > 0.55 ? 0xa884b4 : 0x80649a, 0.14);
  }
}
function virion(r: number, spikes: number, skin: number, grain: number) {
  const atoms = new Atoms();
  for (let i = 0; i < skin; i++) {
    const d = onSphere(i, skin);
    const lump = 1 + 0.02 * Math.sin(d.x * 9 + 1) * Math.sin(d.y * 8) + 0.012 * Math.sin(d.z * 17 + d.x * 11);
    d.add(V(bell(i, 11), bell(i, 14), bell(i, 17)).multiplyScalar(0.018)).normalize();
    const at = d.multiplyScalar(r * lump * (1 + bell(i, 1) * 0.013));
    atoms.add(at.x, at.y, at.z, grain * (0.8 + rnd(i, 2) * 0.75), rnd(i, 3) > 0.96 ? 0x7d93b8 : rnd(i, 4) > 0.5 ? 0x4b4a7c : 0x565b88, 0.16);
  }
  for (let i = 0; i < spikes; i++) spike(atoms, onSphere(i, spikes), r * 0.985, r * 0.42, i * 31);
  return atoms.build(grain * 4, 15);
}

const pathogen: Builder = () => {
  const root = new THREE.Group();
  const mat = atomMaterial();
  const hero = points(virion(0.66, 58, 5200, 0.021), mat);
  root.add(hero);
  const small = virion(0.3, 34, 1500, 0.017);
  const others = [
    { x: -1.35, y: 0.75, z: -2.6, k: 1.1 },
    { x: 1.25, y: 0.75, z: -3.4, k: 1.4 },
    { x: 0.95, y: -0.95, z: 1.35, k: 0.62 },
  ].map((o) => {
    const mesh = points(small, mat);
    mesh.scale.setScalar(o.k);
    root.add(mesh);
    return { mesh, ...o };
  });
  return {
    root,
    update: ({ time, p }) => {
      hero.rotation.set(0.25 + Math.sin(time * 0.11) * 0.12, time * 0.09, 0.12);
      hero.position.z = lerp(-0.5, 0.05, ramp(p, 0, 1));
      others.forEach(({ mesh, x, y, z }, i) => {
        mesh.position.set(x + Math.sin(time * 0.16 + i * 2) * 0.09, y + Math.cos(time * 0.13 + i) * 0.08, z);
        mesh.rotation.set(time * 0.05 + i, time * 0.07, i);
      });
    },
  };
};

const hidden: Builder = () => {
  const root = new THREE.Group();
  const atoms = new Atoms();
  dna(atoms, 46, 0.0245, [0.42, 0.56]);
  const mat = atomMaterial(0);
  const strand = points(atoms.build(0.13, 13), mat);
  const lean = new THREE.Group();
  lean.rotation.set(0.32, 0, -0.42);
  const ring = halo(0.46, 0.005, 1.6);
  lean.add(strand, ring);
  // Neighbouring strands, far out of focus
  const back = [[-1.3, 0.5, -3.2, 0.9], [1.35, -0.3, -4.4, -0.5]].map(([x, y, z, tilt]) => {
    const other = points(strand.geometry, atomMaterial(0));
    other.position.set(x, y, z);
    other.rotation.z = tilt;
    root.add(other);
    return other;
  });
  root.add(lean);
  return {
    root,
    update: ({ time, p }) => {
      strand.rotation.y = time * 0.13;
      back.forEach((o, i) => (o.rotation.y = time * 0.09 + i));
      // The ring of light reads down the strand and stops at the stretch that does not belong
      const found = ramp(p, 0.1, 0.62);
      ring.position.y = lerp(1.35, -0.04, found);
      ring.rotation.set(Math.PI / 2 + Math.sin(time * 0.6) * 0.04, 0, 0);
      mat.uniforms.uGlow.value = ramp(p, 0.52, 0.8) * (0.6 + Math.sin(time * 1.6) * 0.15);
    },
    labels: ({ p }) =>
      p > 0.62 ? [{ text: "unknown sequence", at: V(0.62, -0.36, 0.3), ink: "orchid" }] : [],
  };
};

/* ---------- Chapter 2: the science of discovery ---------- */

const step = (p: number) => clamp((p - 0.1) / 0.75) * 4;
const copies = (p: number) => 2 ** Math.floor(step(p));

/** Inside the reaction: one molecule becomes sixteen. */
const pcr: Builder = () => {
  const root = new THREE.Group();
  const atoms = new Atoms();
  dna(atoms, 17, 0.0155, [0.3, 0.7]);
  const geo = atoms.build(0.085, 13);
  const mat = atomMaterial(0.25);
  const spot = (i: number, k: number) => {
    if (k === 0) return V(0, 0, 0);
    const n = 2 ** k;
    const a = i * 2.39996 + k * 0.7;
    const r = Math.sqrt((i + 0.35) / n) * [0, 0.42, 0.68, 0.88, 1.05][k];
    return V(Math.cos(a) * r, Math.sin(a) * r * 0.92, k < 2 ? 0 : (rnd(i, k) - 0.62) * [0, 0, 1, 1.9, 2.9][k]);
  };
  const strands = Array.from({ length: 16 }, () => {
    const s = points(geo, mat);
    root.add(s);
    return s;
  });
  return {
    root,
    update: ({ time, p }) => {
      const st = step(p);
      const k = Math.min(3, Math.floor(st));
      const t = ramp(st - k, 0, 0.8);
      strands.forEach((s, i) => {
        s.visible = i < 2 ** k || (i < 2 ** (k + 1) && t > 0.01);
        if (!s.visible) return;
        s.position.lerpVectors(spot(i % 2 ** k, k), spot(i, k + 1), t);
        s.position.y += Math.sin(time * 0.5 + i * 1.7) * 0.025;
        s.scale.setScalar(lerp([1.75, 1.3, 1.02, 0.84, 0.72][k], [1.75, 1.3, 1.02, 0.84, 0.72][k + 1], t));
        s.rotation.set(rnd(i, 3) * 0.9 * clamp(st), time * 0.22 + i, (rnd(i, 4) - 0.5) * 2.4 * clamp(st) - 0.4);
      });
    },
    labels: ({ p }) => [{ text: `copies ×${copies(p)}`, at: V(0, -1.02, 0), ink: "orchid" }],
  };
};

const sigmoid = (u: number, mid: number) => 1 / (1 + Math.exp(-(u - mid) * 15));
const tube = (pts: THREE.Vector3[], r: number, mat: THREE.Material, seg = 180) =>
  new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, 8), mat);

/** RT-PCR: wells fluoresce in the dark instrument as the signal climbs. */
const readout: Builder = () => {
  const root = new THREE.Group();
  const tilt = new THREE.Group();
  tilt.rotation.set(0.5, -0.5, 0);
  tilt.position.set(0, -0.62, 0);
  root.add(tilt);
  const COLS = 14;
  const ROWS = 9;
  const gap = 0.225;
  const slab = new THREE.Mesh(
    new RoundedBoxGeometry(COLS * gap + 0.1, 0.12, ROWS * gap + 0.1, 3, 0.03),
    new THREE.MeshStandardMaterial({ color: 0xdfe7f2, roughness: 0.4, metalness: 0.1 }),
  );
  slab.position.y = -0.075;
  tilt.add(slab);
  const n = COLS * ROWS;
  const rims = new THREE.InstancedMesh(
    new THREE.TorusGeometry(0.082, 0.012, 10, 40).rotateX(Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0x9fb4d0, roughness: 0.18, metalness: 0.9 }),
    n,
  );
  const pools = new THREE.InstancedMesh(
    new THREE.CircleGeometry(0.074, 32).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({
      map: sheet(128, 128, (g) => {
        const fill = g.createRadialGradient(58, 54, 4, 64, 64, 64);
        fill.addColorStop(0, "#ffffff");
        fill.addColorStop(0.45, "#ececec");
        fill.addColorStop(0.85, "#c2c2c2");
        fill.addColorStop(1, "#8e8e8e");
        g.fillStyle = fill;
        g.fillRect(0, 0, 128, 128);
      }),
    }),
    n,
  );
  const m = new THREE.Matrix4();
  const at = (i: number) => V(((i % COLS) - (COLS - 1) / 2) * gap, 0, (Math.floor(i / COLS) - (ROWS - 1) / 2) * gap);
  for (let i = 0; i < n; i++) {
    const p = at(i);
    rims.setMatrixAt(i, m.makeTranslation(p.x, -0.012, p.z));
    pools.setMatrixAt(i, m.makeTranslation(p.x, -0.01, p.z));
  }
  rims.frustumCulled = pools.frustumCulled = false;
  tilt.add(rims, pools);
  // light spilling up out of the bright wells
  const lit = Array.from({ length: n }, (_, i) => i).filter((i) => rnd(i, 1) > 0.42);
  const glow = motes(
    lit.map((i): Mote => ({ a: at(i).setY(0.03), r: 0.2, hex: rnd(i, 2) > 0.74 ? 0xa678c0 : 0x3b93c9 })),
    { gain: 0, twinkle: 0.12 },
  );
  tilt.add(glow);

  const W = 2;
  const y0 = -0.2;
  const line = 0.18;
  const height = (u: number, mid: number, top: number) => y0 + sigmoid(u, mid) * top;
  const graph = new THREE.Group();
  graph.position.set(0, 0.08, 0.05);
  root.add(graph);
  const curves = [
    { mid: 0.5, top: 1.1, mat: light(0xd0a0de, 1.5), r: 0.0055 },
    { mid: 0.66, top: 0.92, mat: light(0x4fbdf0, 0.6), r: 0.0032 },
    { mid: 0.8, top: 0.76, mat: light(0x95d4f6, 0.35), r: 0.003 },
    { mid: 3, top: 1, mat: light(0x8f9fd0, 0.5), r: 0.004 }, // negative control stays flat
  ].map((c) => {
    const mesh = tube(Array.from({ length: 70 }, (_, i) => V(-W / 2 + (i / 69) * W, height(i / 69, c.mid, c.top))), c.r, c.mat);
    graph.add(mesh);
    return { mesh, total: mesh.geometry.index!.count };
  });
  const dash = motes(
    Array.from({ length: 70 }, (_, i): Mote => ({ a: V(-W / 2 + (i / 69) * W, line), r: 0.008, hex: 0xb7c8ee })),
    { gain: 0.9, twinkle: 0 },
  );
  const crossing = 0.5 - Math.log(1.1 / (line - y0) - 1) / 15;
  const ring = halo(0.085, 0.005, 2);
  ring.position.set(-W / 2 + crossing * W, line, 0);
  const tip = motes([{ a: V(), r: 0.09, hex: 0xe5b5f2 }], { gain: 1.8, twinkle: 0 });
  graph.add(dash, ring, tip);
  const empty = new THREE.Color(0xc3d0e4);
  const tint = new THREE.Color();
  return {
    root,
    update: ({ time, p }) => {
      const now = ramp(p, 0.1, 0.85);
      root.rotation.y = Math.sin(time * 0.14) * 0.07 - 0.05;
      curves.forEach(({ mesh, total }) => mesh.geometry.setDrawRange(0, Math.floor((now * total) / 48) * 48));
      tip.position.set(-W / 2 + now * W, height(now, 0.5, 1.1), 0);
      ring.scale.setScalar(ramp(now, crossing, crossing + 0.1) + 1e-4);
      for (let i = 0; i < n; i++) {
        const on = rnd(i, 1) > 0.42;
        const v = on ? sigmoid(now, 0.42 + rnd(i, 3) * 0.3) * (1 + 0.08 * Math.sin(time * 2 + i)) : 0.03;
        tint.setHex(rnd(i, 2) > 0.74 ? 0xa678c0 : 0x3b93c9).multiplyScalar(0.75 + rnd(i, 6) * 0.6);
        pools.setColorAt(i, tint.lerp(empty, 1 - Math.min(1, v)));
      }
      pools.instanceColor!.needsUpdate = true;
      dial(glow, "uGain", ramp(now, 0.35, 0.8) * 0.42);
    },
    labels: () => [
      { text: "threshold", at: V(-0.8, line + 0.2, 0.05), ink: "grey" },
      { text: "PCR cycles →", at: V(0.78, y0 - 0.04, 0.05), ink: "blue" },
    ],
  };
};

const FOUR = [0x27a5de, 0xb46fc6, 0x5a56b8, 0x7fc4ec];
/** Sequencing as the instrument sees it: clusters firing, then reads falling into register. */
const reads: Builder = () => {
  const root = new THREE.Group();
  const field: Mote[] = [];
  const ROWS = 15;
  const X = 1.12;
  const ground = (i: number) => V((rnd(i, 1) - 0.5) * 3.8, -0.85 + bell(i, 5) * 0.012, 1.1 - rnd(i, 2) * 3.6);
  let id = 0;
  const spell = (x: number) => FOUR[Math.floor(rnd(Math.round((x + 2) / 0.0335), 21) * 4)];
  for (let row = 0; row < ROWS; row++) {
    let x = -X + rnd(row, 30) * 0.25;
    while (x < X - 0.2) {
      const len = 0.24 + rnd(id, 31) * 0.24;
      const delay = rnd(id, 32) * 0.7;
      const start = ground(id * 77);
      for (let d = 0; d < len && x + d < X; d += 0.0335) {
        const gx = -X + Math.round((x + d + X) / 0.0335) * 0.0335;
        field.push({
          a: start.clone().add(V((rnd(id * 9 + d * 90, 3) - 0.5) * 0.7, 0, (rnd(id * 9 + d * 90, 4) - 0.5) * 0.7)),
          b: V(gx, 0.86 - row * 0.078, bell(row, 8) * 0.05),
          r: 0.0165,
          hex: spell(gx),
          delay,
        });
      }
      x += len + 0.05 + rnd(id, 33) * 0.16;
      id++;
    }
  }
  const lift = motes(field, { gain: 1.15, twinkle: 0.25 });
  const cells = motes(
    Array.from({ length: 3200 }, (_, i): Mote => ({ a: ground(i + 9000), r: 0.012 + rnd(i, 6) * 0.012, hex: FOUR[i % 4] })),
    { gain: 0.8, twinkle: 0.92 },
  );
  const done: Mote[] = [];
  for (let x = -X; x <= X; x += 0.0335)
    for (let k = 0; k < 3; k++)
      done.push({ a: V(x, -0.62 + (k - 1) * 0.022), r: 0.02, hex: spell(x) });
  const whole = motes(done, { gain: 1.5, twinkle: 0.1 });
  const ring = halo(0.11, 0.006, 2);
  root.add(cells, lift, whole, ring);
  return {
    root,
    update: ({ time, p }) => {
      root.rotation.set(0.1, 0.24 + Math.sin(time * 0.13) * 0.07, 0);
      dial(lift, "uMorph", clamp(p * 1.6));
      const head = ramp(p, 0.42, 0.95);
      whole.geometry.setDrawRange(0, Math.floor((head * done.length) / 3) * 3);
      ring.position.set(lerp(-X, X, head), -0.62, 0);
      ring.scale.setScalar(ramp(p, 0.38, 0.46) + 1e-4);
    },
    labels: ({ p }) => [
      { text: "short reads", at: V(-0.93, 1.0), ink: "blue" },
      ...(p > 0.5 ? [{ text: "assembled sequence", at: V(-0.78, -0.79), ink: "orchid" } as Label] : []),
    ],
  };
};

/** CRISPR: the protein rides the DNA in its cleft, locks on and releases a signal. */
const crispr: Builder = () => {
  const root = new THREE.Group();
  const k = 0.0165;
  const strandAtoms = new Atoms();
  dna(strandAtoms, 56, k, [0.36, 0.45]);
  const strandMat = atomMaterial(0);
  const strand = points(strandAtoms.build(0.09, 13), strandMat);
  const turn = new THREE.Group();
  turn.rotation.z = Math.PI / 2;
  turn.add(strand);
  root.add(turn);
  const SITE = (0.5 - 0.405) * 56 * 3.38 * k;

  // Two lobes of packed residues around an open channel
  const blobs = [
    [-0.1, 0.36, -0.12, 0.36], [0.2, 0.4, -0.16, 0.3], [0.02, 0.56, -0.05, 0.26], [-0.26, 0.2, -0.28, 0.28],
    [0.06, -0.38, -0.1, 0.33], [-0.2, -0.32, -0.2, 0.28], [0.27, -0.24, -0.24, 0.26], [0.02, 0, -0.42, 0.34], [-0.05, -0.56, -0.02, 0.2],
  ];
  const inside = (x: number, y: number, z: number) => {
    let f = 0;
    for (const [bx, by, bz, r] of blobs) f += Math.exp((-3.2 * ((x - bx) ** 2 + (y - by) ** 2 + (z - bz) ** 2)) / (r * r));
    f += 0.1 * Math.sin(x * 23 + 1) * Math.sin(y * 19) * Math.sin(z * 21 + 2);
    return f - Math.exp(-9 * (y * y + Math.min(0, z + 0.02) ** 2)) * 1.5;
  };
  const body = new Atoms();
  const g = 0.043;
  let i = 0;
  for (let x = -0.7; x < 0.7; x += g)
    for (let y = -0.95; y < 0.95; y += g)
      for (let z = -0.85; z < 0.45; z += g) {
        i++;
        const [px, py, pz] = [x + (rnd(i, 1) - 0.5) * g, y + (rnd(i, 2) - 0.5) * g, z + (rnd(i, 3) - 0.5) * g];
        const f = inside(px, py, pz);
        if (f < 0.16 || f > 0.62) continue;
        const patch = Math.sin(px * 7) + Math.sin(py * 6 + 1) + Math.sin(pz * 8);
        body.add(px, py, pz, 0.031 + rnd(i, 4) * 0.009, py > 0.02 ? (patch > 0.6 ? 0x8fb4d6 : 0x5f86b4) : patch > 0.6 ? 0xa596cc : 0x74679f, 0.15);
      }
  // guide RNA, threaded through the cleft
  for (let j = 0; j < 210; j++) {
    const u = j / 210;
    const a = u * 15;
    body.add(-0.3 + u * 0.62, 0.17 + Math.cos(a) * 0.045 + bell(j, 1) * 0.012, 0.1 + Math.sin(a) * 0.045 + bell(j, 4) * 0.012, 0.024, 0xcf97de, 0.12, 0.16);
  }
  const cas = points(body.build(0.13, 15), atomMaterial(1));
  root.add(cas);
  const N = 170;
  const signal = motes(
    Array.from({ length: N }, (_, j): Mote => {
      const d = onSphere(j, N);
      return {
        a: V(SITE, 0, 0.12).addScaledVector(d, 0.1),
        b: V(SITE, 0, 0.12).addScaledVector(d, 0.8 + rnd(j, 1) * 0.7),
        r: 0.012 + rnd(j, 2) * 0.016, hex: rnd(j, 3) > 0.3 ? 0xd79bea : 0x95d4f6, delay: rnd(j, 4),
      };
    }),
    { gain: 0, twinkle: 0.2, loop: 0.13 },
  );
  const flare = motes([{ a: V(SITE, 0, 0.3), r: 0.6, hex: 0xb06fc8 }], { gain: 0, twinkle: 0.15 });
  root.add(signal, flare);
  root.position.x = 0.16;
  root.scale.setScalar(0.94);
  return {
    root,
    update: ({ time, p }) => {
      root.rotation.set(0.16, -0.25 + Math.sin(time * 0.15) * 0.08, 0.14);
      strand.rotation.y = 0.6 + Math.sin(time * 0.12) * 0.2;
      const scan = ramp(p, 0.04, 0.55);
      const lock = ramp(p, 0.56, 0.72);
      cas.position.x = lerp(-0.85, SITE, scan);
      cas.rotation.set(Math.sin(time * 0.9) * 0.05 * (1 - lock), Math.sin(time * 0.6) * 0.05, 0);
      cas.scale.setScalar(1 - lock * 0.035);
      strandMat.uniforms.uGlow.value = 0.25 + lock * (1.6 + Math.sin(time * 2) * 0.3);
      dial(signal, "uGain", lock * 1.6);
      dial(flare, "uGain", lock * 0.28);
    },
    labels: ({ p }) => [
      { text: p > 0.62 ? "match found: signal released" : "guide RNA scanning", at: V(0.3, -0.98), ink: "orchid" },
    ],
  };
};

/* ---------- Chapter 3: intelligence meets biology ---------- */

/** Every read is one point. Analysis pulls the cloud into families; one lights up. */
const intelligence: Builder = () => {
  const root = new THREE.Group();
  const groups = [
    { at: V(0.42, -0.08, 0.15), r: 0.3, hex: 0xd193e4, share: 0.24 },
    { at: V(-0.62, 0.55, -0.4), r: 0.26, hex: 0x4aa6d8, share: 0.17 },
    { at: V(-0.72, -0.42, 0.1), r: 0.24, hex: 0x6d7fc9, share: 0.15 },
    { at: V(0.28, 0.82, -0.7), r: 0.24, hex: 0x7fb9e0, share: 0.14 },
    { at: V(-0.1, -0.86, -0.6), r: 0.23, hex: 0x5b8fc7, share: 0.13 },
    { at: V(1.0, 0.5, -1.0), r: 0.2, hex: 0x7a70b8, share: 0.1 },
  ];
  const total = 5200;
  const make = (key: boolean) => {
    const list: Mote[] = [];
    for (let i = 0; i < total; i++) {
      let pick = rnd(i, 1);
      const k = groups.findIndex((g) => (pick -= g.share) < 0);
      if ((k === 0) !== key) continue;
      const a = V((rnd(i, 2) - 0.5) * 2.5, (rnd(i, 3) - 0.5) * 2.1, (rnd(i, 4) - 0.5) * 2.4);
      let b: THREE.Vector3;
      if (k < 0) {
        // strays, strung out between families
        const from = groups[1 + (i % 5)].at;
        b = from.clone().lerp(groups[0].at, rnd(i, 5)).add(V(bell(i, 6), bell(i, 9), bell(i, 12)).multiplyScalar(0.035));
        b.y += Math.sin(rnd(i, 5) * Math.PI) * 0.1;
      } else {
        const g = groups[k];
        const arm = rnd(i, 15) * TAU;
        const reach = Math.pow(rnd(i, 16), 0.65) * g.r;
        // uneven, lobed edges, like a real embedding
        const lobe = 1 + 0.35 * Math.sin(arm * 3 + k) + 0.18 * Math.sin(arm * 5 + k * 2);
        b = g.at.clone().add(V(Math.cos(arm) * reach * lobe, Math.sin(arm) * reach * lobe, bell(i, 17) * g.r * 0.42));
      }
      list.push({ a, b, r: 0.0085 + rnd(i, 20) * 0.0085, hex: k < 0 ? 0x5668a6 : groups[k].hex, delay: rnd(i, 21) });
    }
    return motes(list, { twinkle: 0.45 });
  };
  const rest = make(false);
  const key = make(true);
  const ring = halo(0.5, 0.0055, 2);
  ring.position.copy(groups[0].at);
  root.add(rest, key, ring);
  let m = 0;
  return {
    root,
    update: ({ time, step: at, still, aiView }) => {
      // The visitor's Raw / AI choice overrides the story.
      const goal = (aiView ?? at >= AI_STEP) ? 1 : 0;
      m = still ? goal : m + clamp(goal - m, -0.0075, 0.0075);
      root.rotation.set(Math.sin(time * 0.11) * 0.06, Math.sin(time * 0.1) * 0.22, 0);
      dial(rest, "uMorph", m);
      dial(key, "uMorph", m);
      dial(rest, "uGain", lerp(1, 0.75, m));
      dial(key, "uGain", lerp(0.75, 1.35, m));
      ring.scale.setScalar(ramp(m, 0.75, 1) + 1e-4);
      ring.rotation.set(-root.rotation.x, -root.rotation.y, 0);
    },
    labels: () => {
      const note: Label = { text: "illustrative data", at: V(-0.85, -0.93), ink: "grey" };
      return m > 0.88
        ? [
            { text: "organism detected", at: V(0.62, -0.72, 0.15), ink: "orchid" },
            { text: "resistance marker", at: V(0.62, -0.88, 0.15), ink: "orchid" },
            note,
          ]
        : [note];
    },
  };
};

/* ---------- Chapter 4: precision with purpose ---------- */

/** A radiograph of a hip replacement, with infection glowing along the stem. */
const implant: Builder = () => {
  const root = new THREE.Group();
  const bone = (gain = 0.34, base = 0.03) => xray(0x9cc4e8, gain, base, 1.7, 1);
  const flesh = xray(0x4d5fa8, 0.05, 0.012, 1.4);
  const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, z = 0) => {
    const o = new THREE.Mesh(geo, mat);
    o.position.z = z;
    root.add(o);
    return o;
  };
  // thigh and hip, barely there
  mesh(limb([[-0.35, 1.9, 1.0], [-0.1, 0.9, 0.98], [0.1, 0, 0.78], [0.1, -1, 0.62], [0.08, -2, 0.55]], 0.8), flesh);
  // femur: trochanters, then a long shaft with its marrow cavity
  mesh(limb([[-0.13, 0.42, 0.1], [0.05, 0.36, 0.21], [0.16, 0.2, 0.235], [0.13, 0, 0.21], [0.1, -0.3, 0.165], [0.09, -0.8, 0.15], [0.08, -1.4, 0.15], [0.07, -2, 0.16]], 0.85), bone());
  mesh(limb([[0.1, 0.05, 0.1], [0.09, -0.4, 0.098], [0.085, -0.9, 0.085], [0.075, -2, 0.085]], 0.85), bone(0.16, 0));
  mesh(limb([[0.2, 0.3, 0.1], [0.27, 0.48, 0.11], [0.24, 0.62, 0.06]], 0.8), bone(0.24));
  mesh(limb([[-0.04, 0.02, 0.05], [-0.13, -0.08, 0.065], [-0.08, -0.2, 0.04]], 0.8), bone(0.24));
  // pelvis: iliac wing, socket, and the ring below it
  mesh(limb([[-0.4, 0.62, 0.26], [-0.5, 0.92, 0.25], [-0.62, 1.25, 0.42], [-0.66, 1.62, 0.5]], 0.3), bone(0.3, 0.035));
  mesh(limb([[-0.02, 1.62, 0.07], [-0.12, 1.3, 0.07], [-0.24, 1.02, 0.08], [-0.3, 0.86, 0.09]], 0.7), bone(0.2));
  mesh(limb([[-0.52, 0.5, 0.14], [-0.78, 0.42, 0.09], [-1.05, 0.34, 0.1], [-1.13, 0.12, 0.09], [-0.98, -0.08, 0.08], [-0.76, -0.16, 0.12], [-0.56, 0.0, 0.11], [-0.5, 0.26, 0.12]], 0.7, true), bone(0.26));
  mesh(limb([[-0.62, 0.66, 0.05], [-0.95, 0.62, 0.05], [-1.35, 0.56, 0.07]], 0.7), bone(0.2));
  // sacrum and spine fading into the midline
  [0, 1, 2, 3].forEach((i) =>
    mesh(limb([[-1.62, 0.78 + i * 0.27, 0.12], [-1.38, 0.8 + i * 0.28, 0.12], [-1.18 + i * 0.03, 0.84 + i * 0.29, 0.07]], 0.7), bone(0.2)),
  );

  const metal = () => xray(0xdcebfa, 0.26, 0.24, 1.2);
  mesh(limb([[-0.19, 0.47, 0.058], [-0.06, 0.35, 0.085], [0.04, 0.18, 0.115], [0.08, -0.1, 0.092], [0.085, -0.45, 0.068], [0.08, -0.78, 0.045], [0.078, -0.86, 0.025]], 0.6), metal());
  mesh(limb([[-0.12, 0.41, 0.05], [-0.24, 0.52, 0.045], [-0.34, 0.6, 0.05]], 1), metal());
  const head = mesh(new THREE.SphereGeometry(0.155, 48, 32), metal());
  head.position.set(-0.38, 0.635, 0);
  const cup = mesh(new THREE.SphereGeometry(0.225, 48, 24, 0, TAU, 0, Math.PI * 0.5), xray(0xdcebfa, 0.35, 0.1, 1.4));
  cup.position.copy(head.position);
  cup.rotation.z = 0.72;
  // fixation screws
  for (const [dx, a] of [[-0.02, 0.35], [-0.12, 0.75]] as const) {
    const s = mesh(limb([[0, 0, 0.014], [0, 0.32, 0.012]], 1), metal());
    s.position.set(-0.4 + dx, 0.84, 0);
    s.rotation.z = a;
  }

  const N = 1500;
  const colony = motes(
    Array.from({ length: N }, (_, i): Mote => {
      const y = -0.28 + bell(i, 1) * 0.2;
      const side = rnd(i, 4) > 0.5 ? 1 : -1;
      const x = 0.082 + side * (0.085 + Math.abs(bell(i, 5)) * 0.036);
      const seed = V(0.082 + side * 0.08, -0.28, 0);
      return { a: seed, b: V(x, y, bell(i, 8) * 0.06), r: 0.009 + rnd(i, 11) * 0.014, hex: rnd(i, 12) > 0.25 ? 0xc47bdb : 0xe7a9d6, delay: clamp(Math.abs(y + 0.28) * 2.6) };
    }),
    { gain: 0.6, twinkle: 0.35 },
  );
  const haze = motes([{ a: V(0.08, -0.28, 0.05), r: 0.52, hex: 0x9a55b5 }], { gain: 0, twinkle: 0.2 });
  const ring = halo(0.42, 0.006, 1.9);
  ring.position.set(0.082, -0.28, 0.1);
  root.add(colony, haze, ring);
  return {
    root,
    update: ({ time, p }) => {
      root.position.set(0.16, -0.18, 0);
      root.rotation.y = Math.sin(time * 0.16) * 0.2;
      const grown = ramp(p, 0.12, 0.9);
      dial(colony, "uMorph", grown);
      dial(colony, "uGain", 0.62 * ramp(p, 0.1, 0.4));
      dial(haze, "uGain", 0.34 * grown);
      ring.scale.setScalar(ramp(p, 0.45, 0.7) + 1e-4);
      ring.rotation.y = -root.rotation.y;
    },
    labels: ({ p }) => (p > 0.62 ? [{ text: "biofilm", at: V(0.72, -0.28, 0.1), ink: "orchid" }] : []),
  };
};

const pill = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill: string, r = h / 2) => {
  g.fillStyle = fill;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
};
const logoOn = (map: THREE.CanvasTexture, x: number, y: number, w: number) => {
  const img = new Image();
  img.onload = () => {
    (map.image as HTMLCanvasElement).getContext("2d")!.drawImage(img, x, y, w, (w * 619) / 2500);
    map.needsUpdate = true;
  };
  img.src = "/images/logo.png";
};

/** The report on a real screen in a dim room. Each reader's part brightens. */
const report: Builder = () => {
  const root = new THREE.Group();
  const page = (who: "clinician" | "patient") => {
    const map = sheet(1200, 1640, (g) => {
      g.fillStyle = "#f3f6fb";
      g.fillRect(0, 0, 1200, 1640);
      pill(g, 0, 0, 1200, 250, "#ffffff", 0);
      pill(g, 80, 310, 460, 26, css(TINT.violet));
      pill(g, 80, 362, 760, 14, "#c9d5e5");
      pill(g, 80, 394, 660, 14, "#c9d5e5");
      const card = (y: number, h: number, on: boolean) => {
        g.globalAlpha = 1;
        if (on) {
          g.shadowColor = "rgba(33,26,66,0.28)";
          g.shadowBlur = 50;
          g.shadowOffsetY = 18;
        }
        pill(g, 60, y, 1080, h, "#ffffff", 46);
        g.shadowColor = "transparent";
        if (on) {
          g.lineWidth = 7;
          g.strokeStyle = css(TINT.orchid);
          g.stroke();
        }
        g.globalAlpha = on ? 1 : 0.6;
      };
      const say = (text: string, y: number) => {
        g.fillStyle = "#211a42";
        g.font = "600 54px Archivo, Arial, sans-serif";
        g.fillText(text, 330, y);
      };
      const first = who === "patient";
      card(470, 420, first);
      // coverage plot
      g.strokeStyle = css(TINT.orchid);
      g.lineWidth = 6;
      g.beginPath();
      for (let x = 0; x <= 960; x += 6) {
        const peak = Math.exp(-(((x - 610) / 60) ** 2)) * 130 + Math.exp(-(((x - 220) / 40) ** 2)) * 34;
        const y = 830 - peak - rnd(x, 1) * 9;
        if (x) g.lineTo(120 + x, y);
        else g.moveTo(120, y);
      }
      g.stroke();
      const art = g.createRadialGradient(190, 575, 10, 200, 585, 78);
      art.addColorStop(0, "#d9b8e2");
      art.addColorStop(1, css(TINT.violet));
      g.fillStyle = art;
      g.beginPath();
      g.arc(200, 585, 62, 0, TAU);
      g.fill();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * TAU;
        g.beginPath();
        g.arc(200 + Math.cos(a) * 77, 585 + Math.sin(a) * 77, 9, 0, TAU);
        g.fill();
      }
      say("organism detected", 575);
      pill(g, 330, 612, 620, 20, "#dfe7f1");
      pill(g, 330, 612, 560, 20, css(TINT.orchid));
      card(930, 560, !first);
      g.fillStyle = "#211a42";
      g.font = "600 54px Archivo, Arial, sans-serif";
      g.fillText("resistance marker", 120, 1030);
      for (let i = 0; i < 6; i++) {
        const y = 1086 + i * 62;
        const strong = [0, 3].includes(i);
        pill(g, 120, y + 6, 190 + rnd(i, 2) * 90, 18, "#b9c6d9");
        pill(g, 460, y, 560, 30, "#e6edf5");
        pill(g, 460, y, strong ? 470 + rnd(i, 3) * 70 : 90 + rnd(i, 3) * 130, 30, css(strong ? TINT.orchid : TINT.steel));
      }
      g.globalAlpha = 1;
    });
    logoOn(map, 70, 52, 600);
    return map;
  };
  const dim = 0.6;
  const face = (map: THREE.Texture) =>
    new THREE.MeshBasicMaterial({ map, transparent: true, color: new THREE.Color(dim, dim, dim), toneMapped: false });
  const [w, h] = [1.32, 1.804];
  const device = new THREE.Mesh(
    new RoundedBoxGeometry(w + 0.1, h + 0.1, 0.05, 6, 0.024),
    new THREE.MeshStandardMaterial({ color: 0x9aa3bd, roughness: 0.24, metalness: 0.95 }),
  );
  const bezel = new THREE.Mesh(
    new RoundedBoxGeometry(w + 0.085, h + 0.085, 0.01, 4, 0.004),
    new THREE.MeshStandardMaterial({ color: 0x05040d, roughness: 0.08, metalness: 0.2 }),
  );
  bezel.position.z = 0.022;
  const faces = (["clinician", "patient"] as const).map((who, i) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), face(page(who)));
    mesh.position.z = 0.0285 + i * 0.0006;
    mesh.renderOrder = i;
    return mesh;
  });
  // a pane of glass over the screen, catching the room
  const pane = new THREE.Mesh(
    new THREE.PlaneGeometry(w + 0.07, h + 0.07),
    new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.06, metalness: 0, specularIntensity: 0.12, ...ADD }),
  );
  pane.position.z = 0.031;
  pane.renderOrder = 3;
  const spill = motes([{ a: V(0, 0, -0.35), r: 1.9, hex: 0x4d62ae }], { gain: 0.3, twinkle: 0.05 });
  root.add(spill, device, bezel, ...faces, pane);
  root.scale.setScalar(0.87);
  let who = 0;
  return {
    root,
    update: ({ time, p, still, audience }) => {
      const goal = audience === "clinician" ? 0 : 1;
      who = still ? goal : who + (goal - who) * 0.08;
      faces[1].material.opacity = who;
      root.rotation.set(-0.13, lerp(-0.62, -0.4, ramp(p, 0, 1)) + Math.sin(time * 0.18) * 0.05, 0.05);
    },
    labels: () => [{ text: "sample report · illustrative", at: V(0, 1.06), ink: "grey" }],
  };
};

/* ---------- Chapter 5: a connected healthcare ecosystem ---------- */

/** A city at night seen from the air. Invented streets, deliberately not a map. */
const ecosystem: Builder = () => {
  const root = new THREE.Group();
  const floor = new THREE.Group();
  floor.rotation.x = 0.5;
  root.add(floor);
  const hubs = [
    { name: "Hospitals", x: -0.88, z: -0.95 },
    { name: "Clinicians", x: 0.86, z: -1.05 },
    { name: "Laboratories", x: -0.86, z: 0.62 },
    { name: "Franchise centres", x: 0.84, z: 0.66 },
  ];
  const heat = (x: number, z: number) =>
    hubs.reduce((v, h) => v + Math.exp(-((x - h.x) ** 2 + (z - h.z) ** 2) / 0.09), Math.exp(-(x * x + z * z) / 0.14) * 1.3);
  const lights: Mote[] = [];
  const cool = [0xbfe3fa, 0x7cc4ee, 0xd8c6ee, 0xa78fd0];
  for (let i = 0; i < 26000 && lights.length < 7600; i++) {
    // lights sit on streets: snap one axis to an irregular, slightly bent grid
    let x = (rnd(i, 1) - 0.5) * 5;
    let z = (rnd(i, 2) - 0.62) * 6;
    const main = rnd(i, 3) > 0.7;
    const grid = main ? 0.42 : 0.105;
    if (i % 2) x = Math.round(x / grid) * grid + Math.sin(z * 1.7) * 0.05;
    else z = Math.round(z / grid) * grid + Math.sin(x * 1.4 + 1) * 0.06;
    const v = heat(x, z);
    if (rnd(i, 4) > 0.12 + v * 0.75 + (main ? 0.2 : 0)) continue;
    const tall = v > 0.45 && rnd(i, 5) > 0.45 ? Math.pow(rnd(i, 6), 2) * 0.3 * Math.min(1.3, v) : 0;
    lights.push({ a: V(x, tall, z), r: 0.006 + rnd(i, 7) * (main ? 0.012 : 0.007), hex: cool[Math.floor(rnd(i, 8) * 4)] });
  }
  const city = motes(lights, { gain: 0.95, twinkle: 0.35 });
  floor.add(city);
  const glow = motes(
    [...hubs, { x: 0, z: 0 }].map((h, i): Mote => ({ a: V(h.x, 0.05, h.z), r: i === 4 ? 0.5 : 0.34, hex: i === 4 ? 0x9b5fb8 : 0x2f7fc0 })),
    { gain: 0.34, twinkle: 0.1 },
  );
  floor.add(glow);
  const rings = [...hubs, { x: 0, z: 0 }].map((h, i) => {
    const ring = halo(i === 4 ? 0.25 : 0.15, 0.0045, i === 4 ? 2.2 : 1.1);
    ring.position.set(h.x, 0.012, h.z);
    ring.rotation.x = Math.PI / 2;
    floor.add(ring);
    return ring;
  });
  // samples travel in, answers travel out
  const traffic: Mote[] = [];
  hubs.forEach((h, k) => {
    for (let i = 0; i < 130; i++) {
      const away = i % 2;
      const near = V(0, 0.03, 0);
      const far = V(h.x + bell(i, k) * 0.012, 0.03, h.z + bell(i, k + 5) * 0.012);
      traffic.push({ a: away ? near : far, b: away ? far : near, r: 0.007 + rnd(i, k) * 0.009, hex: away ? 0xd79bea : 0x7fd0fb, delay: rnd(i, k + 9) });
    }
    const path = Array.from({ length: 40 }, (_, i) => {
      const t = i / 39;
      return V(h.x * t, 0.03 + Math.sin(t * Math.PI) * 0.46, h.z * t);
    });
    floor.add(tube(path, 0.0022, light(0x9fb8f0, 0.7), 80));
  });
  const flow = motes(traffic, { gain: 1.5, twinkle: 0.1, loop: 0.085, arc: 0.46 });
  floor.add(flow);
  const spot = (x: number, y: number, z: number) => V(x, y, z).applyEuler(floor.rotation);
  return {
    root,
    update: ({ time, p }) => {
      root.rotation.y = Math.sin(time * 0.09) * 0.16;
      root.position.set(0, lerp(0.02, 0.16, ramp(p, 0, 1)), lerp(-0.7, 0, ramp(p, 0, 1)));
      dial(flow, "uGain", 1.5 * ramp(p, 0.1, 0.4));
      rings.forEach((r, i) => r.scale.setScalar(ramp(p, 0.08 + (i % 5) * 0.06, 0.3 + (i % 5) * 0.06) * (1 + 0.04 * Math.sin(time * 1.4 + i)) + 1e-4));
    },
    labels: () => [
      { text: "BioCipher", at: spot(0, 0, 0.36), ink: "orchid" },
      ...hubs.map(({ name, x, z }): Label => ({ text: name, at: spot(x, 0, z + 0.28), ink: "grey" })),
    ],
  };
};

/** The next sample: a glass vial on the bench, its code suspended inside. */
const sample: Builder = () => {
  const root = new THREE.Group();
  const V2 = (list: number[][]) => list.map(([x, y]) => new THREE.Vector2(x, y));
  const vial = new THREE.Group();
  root.add(vial);
  const glass = (side: THREE.Side) =>
    new THREE.MeshPhysicalMaterial({
      color: 0x0c0b1c, roughness: 0.04, metalness: 0, side,
      ...ADD, clearcoat: 0.45, clearcoatRoughness: 0.03, ior: 1.5, specularIntensity: 0.6,
    });
  const wall = new THREE.LatheGeometry(
    V2([[0, -1.02], [0.33, -1.02], [0.39, -0.99], [0.405, -0.93], [0.405, 0.42], [0.39, 0.52], [0.31, 0.6], [0.285, 0.64], [0.285, 0.72]]), 96,
  );
  const bore = new THREE.LatheGeometry(V2([[0, -0.95], [0.31, -0.95], [0.365, -0.9], [0.365, 0.42], [0.35, 0.5], [0.26, 0.6]]), 96);
  const back = new THREE.Mesh(wall, glass(THREE.BackSide));
  const inner = new THREE.Mesh(bore, glass(THREE.FrontSide));
  const front = new THREE.Mesh(wall, glass(THREE.FrontSide));
  const edge = new THREE.Mesh(wall, xray(0x9ccbee, 0.42, 0.006, 3.2));
  const fluid = new THREE.Mesh(
    new THREE.LatheGeometry(V2([[0, -0.94], [0.3, -0.94], [0.355, -0.89], [0.355, 0.2]]), 80),
    xray(0x3f7fc4, 0.2, 0.03, 1.6),
  );
  const top = new THREE.Mesh(new THREE.CircleGeometry(0.355, 64).rotateX(-Math.PI / 2), light(0x4a86c8, 0.22));
  top.position.y = 0.2;
  back.renderOrder = 1;
  fluid.renderOrder = top.renderOrder = 2;
  inner.renderOrder = 3;
  front.renderOrder = edge.renderOrder = 5;
  const cap = new THREE.Mesh(
    new THREE.LatheGeometry(V2([[0, 0.96], [0.29, 0.96], [0.325, 0.945], [0.335, 0.91], [0.335, 0.7], [0.325, 0.685], [0.28, 0.685]]), 96),
    new THREE.MeshPhysicalMaterial({ color: 0x4b3d80, roughness: 0.42, metalness: 0.1, clearcoat: 0.35, clearcoatRoughness: 0.4 }),
  );
  const crimp = new THREE.Mesh(
    new THREE.LatheGeometry(V2([[0.29, 0.6], [0.318, 0.61], [0.322, 0.64], [0.322, 0.69], [0.29, 0.7]]), 96),
    new THREE.MeshStandardMaterial({ color: 0xc9d2e4, roughness: 0.26, metalness: 1 }),
  );
  vial.add(back, fluid, top, inner, front, edge, cap, crimp);

  const atoms = new Atoms();
  dna(atoms, 22, 0.0128, [0.4, 0.6]);
  const strand = points(atoms.build(0.07, 13), atomMaterial(0.35));
  strand.position.y = -0.3;
  vial.add(strand);
  const suspended = motes(
    Array.from({ length: 260 }, (_, i): Mote => {
      const a = rnd(i, 1) * TAU;
      const r = Math.sqrt(rnd(i, 2)) * 0.31;
      const y = -0.88 + rnd(i, 3) * 1.0;
      return { a: V(Math.cos(a) * r, y, Math.sin(a) * r), b: V(Math.cos(a + 1) * r, y + 0.12, Math.sin(a + 1) * r), r: 0.004 + rnd(i, 4) * 0.007, hex: rnd(i, 5) > 0.35 ? 0x8fd2fa : 0xd79bea, delay: rnd(i, 6) };
    }),
    { gain: 1.1, twinkle: 0.4, loop: 0.05 },
  );
  vial.add(suspended);
  const tag = sheet(1500, 420, (g) => {
    g.fillStyle = "#e9edf4";
    g.fillRect(0, 0, 1500, 420);
    for (let i = 0; i < 46; i++) {
      g.fillStyle = "#211a42";
      g.fillRect(1120 + i * 6.5, 100, rnd(i, 1) > 0.5 ? 5 : 2, 220);
    }
  });
  logoOn(tag, 110, 100, 900);
  const wrap = 2.05;
  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4075, 0.4075, 0.234, 64, 1, true, -wrap / 2, wrap),
    new THREE.MeshStandardMaterial({ map: tag, roughness: 0.62 }),
  );
  label.position.y = -0.8;
  label.renderOrder = 6;
  vial.add(label);
  // bench: a dark, softly reflecting surface
  const pool = motes([{ a: V(0, -1.05, 0.05), r: 0.75, hex: 0x3a5fae }, { a: V(0, -0.35, -0.3), r: 0.95, hex: 0x5b3f98 }], { gain: 0.2, twinkle: 0.08 });
  root.add(pool);
  root.scale.setScalar(0.9);
  root.position.y = 0.07;
  return {
    root,
    update: ({ time, p }) => {
      vial.rotation.set(0.1, Math.sin(time * 0.17) * 0.3 - 0.12, -0.1);
      vial.position.set(0, Math.sin(time * 0.35) * 0.018, lerp(-0.5, 0, ramp(p, 0, 1)));
      strand.rotation.y = time * 0.25;
    },
  };
};

/** The scene behind each step in BEATS. Two steps share the intelligence scene. */
const BY_STEP = [
  pathogen, hidden, pcr, readout, reads, crispr, intelligence, intelligence, implant, report, ecosystem, sample,
];
export const SCENES = [...new Set(BY_STEP)];
export const sceneOf = (step: number) => SCENES.indexOf(BY_STEP[step]);
