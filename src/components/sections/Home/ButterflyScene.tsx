import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";

/** Wing size in scene units; the picture is one wing of logo.png, hinge on its right edge. */
const H = 2;
const W = (H * 840) / 1455;
/** Centre of the keyhole of light between the wings. */
const KEY_Y = 0.02;

const NOISE = /* glsl */ `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
`;

const wingVertex = /* glsl */ `
  uniform float uTime; uniform float uFlap;
  varying vec2 vUv; varying vec3 vView; varying float vAngle;
  void main() {
    vUv = uv;
    float d = 1.0 - uv.x;           // 0 at the body, 1 at the wing tip
    float low = 1.0 - uv.y;         // the hind wing follows the fore wing
    float t = uTime * 2.3 - d * 0.75 - low * 0.55;
    float beat = sin(t) + 0.22 * sin(t * 2.0 + 0.6);
    float a = (0.2 + 0.4 * beat) * uFlap + 0.1;
    a += d * d * 0.16;              // the tips curl
    vec3 p = vec3(-d * ${W.toFixed(4)} * cos(a), position.y, d * ${W.toFixed(4)} * sin(a));
    p.z += 0.05 * sin(low * 3.1416) * d;
    vAngle = a;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vView = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;
const wingFragment = /* glsl */ `
  uniform sampler2D uMap; uniform float uTime; uniform float uFade;
  varying vec2 vUv; varying vec3 vView; varying float vAngle;
  ${NOISE}
  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.01) discard;
    vec3 n = normalize(cross(dFdx(vView), dFdy(vView)));
    n *= sign(n.z);
    vec3 col = tex.rgb;
    // veins fan out from the root, with fine scales combed along them
    vec2 q = (vUv - vec2(0.98, 0.52)) * vec2(0.577, 1.0);
    float r = length(q);
    float ang = atan(q.y, -q.x);
    float bent = ang + 0.09 * sin(r * 9.0) + 0.05 * noise(q * 7.0);
    float cellv = abs(fract(bent * 4.4) - 0.5);
    float vein = 1.0 - smoothstep(0.0, 0.022 + 0.012 / (r + 0.12), 0.5 - cellv);
    float fine = noise(vec2(bent * 95.0, r * 9.0));
    float cross_ = noise(vec2(bent * 14.0, r * 60.0));
    float body = smoothstep(0.05, 0.3, r);
    col *= 1.0 + (fine - 0.5) * 0.2 * body + (cross_ - 0.5) * 0.07 * body;
    col = mix(col, col * vec3(0.5, 0.62, 0.86), vein * 0.34 * body);
    // structural colour: the hue slides as the wing turns, as on a morpho
    float turn = 1.0 - abs(n.z);
    float sheen = 0.5 + 0.5 * sin(turn * 7.0 + r * 5.0 - uTime * 0.5 + fine * 0.8);
    col = mix(col, mix(vec3(0.16, 0.72, 0.96), vec3(0.67, 0.5, 0.86), vUv.y < 0.42 ? 0.85 : sheen * 0.35), 0.17 * sheen);
    float light = dot(n, normalize(vec3(-0.35, 0.6, 0.75)));
    col = pow(col, vec3(0.88)) * (0.86 + 0.26 * max(0.0, light));
    float gloss = pow(max(0.0, dot(reflect(-normalize(vec3(-0.35, 0.6, 0.75)), n), normalize(-vView))), 18.0);
    col += vec3(0.75, 0.93, 1.0) * gloss * (0.22 + fine * 0.3);
    // glittering scales
    vec2 g = floor(vUv * vec2(150.0, 260.0));
    float spark = step(0.988, hash(g)) * pow(0.5 + 0.5 * sin(uTime * 1.7 + hash(g + 3.0) * 40.0), 10.0);
    col += spark * 0.55;
    // light from the keyhole spills onto the inner edges
    float spill = exp(-length((vUv - vec2(1.0, 0.5)) * vec2(1.155, 2.0)) * 6.5);
    col = mix(col, vec3(0.93, 0.985, 1.0), spill * 0.85);
    float a = tex.a * uFade;
    gl_FragColor = vec4(col * a, a);
  }
`;

const flatVertex = /* glsl */ `
  varying vec2 vP;
  void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
/** Rays and haze thrown by the keyhole, painted as colour on white. */
const rayFragment = /* glsl */ `
  uniform float uTime; uniform float uFade; varying vec2 vP;
  ${NOISE}
  void main() {
    float r = length(vP);
    float a = atan(vP.y, vP.x);
    vec2 dir = vec2(cos(a), sin(a));
    float rays = noise(dir * 5.0 + uTime * 0.12) * noise(dir * 13.0 - uTime * 0.09);
    rays = pow(rays, 1.25) * 2.4;
    float haze = exp(-r * r * 1.15);
    float reach = smoothstep(2.35, 0.15, r);
    float alpha = haze * 0.46 + rays * reach * reach * 0.62;
    vec3 col = mix(vec3(0.36, 0.76, 0.97), vec3(0.61, 0.52, 0.86), smoothstep(-0.7, 0.9, -vP.y + 0.35 * sin(a * 2.0)));
    alpha = clamp(alpha, 0.0, 0.8) * smoothstep(2.4, 1.5, r) * uFade;
    gl_FragColor = vec4(col * alpha, alpha);
  }
`;
const keyFragment = /* glsl */ `
  uniform float uTime; uniform float uOpen; varying vec2 vP;
  void main() {
    float ball = length(vP) - 0.098;
    float y = clamp(-vP.y / 0.42, 0.0, 1.0);
    float skirt = max(abs(vP.x) - mix(0.036, 0.1, y), max(vP.y, -vP.y - 0.42));
    float d = min(ball, skirt);
    float pulse = 1.0 + 0.12 * sin(uTime * 1.6);
    float shape = smoothstep(0.012, -0.012, d);
    float glow = exp(-max(d, 0.0) * 13.0 / pulse) * 0.75;
    float cross_ = exp(-abs(vP.y) * 46.0) * exp(-abs(vP.x) * 3.4) * 0.5;
    float alpha = clamp(max(shape, max(glow, cross_)), 0.0, 1.0) * smoothstep(1.0, 0.7, length(vP));
    alpha = max(alpha, uOpen);
    gl_FragColor = vec4(vec3(1.0) * alpha, alpha);
  }
`;

/** The code inside the light: a double helix of points, and pollen adrift around the wings. */
function motes(showHelix: boolean) {
  const pos: number[] = [];
  const kind: number[] = [];
  const size: number[] = [];
  const hue: number[] = [];
  const rnd = (i: number, k: number) => {
    const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const add = (x: number, y: number, z: number, k: number, s: number, c: number) => {
    pos.push(x, y, z);
    kind.push(k);
    size.push(s);
    hue.push(c);
  };
  if (showHelix) {
    for (let i = 0; i < 64; i++) {
      const u = i / 64;
      for (const side of [0, 1]) add(u, side, 0, 1, 0.021, side);
      if (i % 3 === 0) for (let k = 1; k < 6; k++) add(u, k / 6, 0, 1, 0.009, k / 6);
    }
  }
  for (let i = 0; i < 150; i++)
    add(-1.15 + rnd(i, 1) * 3, (rnd(i, 2) - 0.5) * 3, (rnd(i, 3) - 0.5) * 2.4, 0, 0.006 + rnd(i, 4) ** 3 * 0.026, rnd(i, 5));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("aKind", new THREE.Float32BufferAttribute(kind, 1));
  geo.setAttribute("aSize", new THREE.Float32BufferAttribute(size, 1));
  geo.setAttribute("aHue", new THREE.Float32BufferAttribute(hue, 1));
  return geo;
}
const moteVertex = /* glsl */ `
  attribute float aKind; attribute float aSize; attribute float aHue;
  uniform float uTime; uniform float uPx; uniform float uFade;
  varying vec3 vTint; varying float vA;
  void main() {
    vec3 p = position;
    float a = 0.55;
    if (aKind > 0.5) {
      float u = fract(position.x + uTime * 0.022);
      float turn = u * 15.0 + uTime * 0.35;
      float w = 0.05 + 0.12 * smoothstep(0.0, 0.35, u);
      p = vec3(cos(turn) * w * (1.0 - 2.0 * position.y), ${KEY_Y.toFixed(2)} - 0.4 - u * 1.25, sin(turn) * w * (1.0 - 2.0 * position.y));
      a = smoothstep(0.0, 0.1, u) * smoothstep(1.0, 0.5, u) * (0.62 + 0.38 * sin(turn + position.y * 3.14));
    } else {
      p += 0.09 * vec3(sin(uTime * 0.4 + position.y * 9.0), cos(uTime * 0.33 + position.x * 7.0), 0.0);
      a *= 0.6 + 0.4 * sin(uTime * 0.9 + position.x * 20.0);
    }
    vTint = mix(vec3(0.15, 0.62, 0.86), vec3(0.6, 0.42, 0.74), aHue);
    vA = a * uFade;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = max(1.5, aSize * 2.0 * uPx / max(0.2, -mv.z));
  }
`;
const moteFragment = /* glsl */ `
  varying vec3 vTint; varying float vA;
  void main() {
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float d = length(c);
    float a = smoothstep(1.0, 0.75, d) * vA;
    vec3 col = mix(vTint, vec3(1.0), 0.45 * smoothstep(0.8, 0.0, length(c - vec2(-0.3, -0.35))));
    gl_FragColor = vec4(col * a, a);
  }
`;

const smooth = (v: number, a: number, b: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** The butterfly from the BioCipher logo, alive, with a keyhole of light at its heart. */
export default function ButterflyScene({
  progress,
  align = "right",
  showHelix = true,
  className,
}: {
  /** 0 to 1: how far the visitor has flown into the light. */
  progress?: RefObject<number>;
  /** Horizontal anchor for the butterfly on desktop layouts. */
  align?: "right" | "left";
  /** Whether to render the DNA double helix particles beneath the keyhole. */
  showHelix?: boolean;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      el.dataset.plain = "true"; // no WebGL: styles.css shows the still mark
      return;
    }
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    el.append(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.02, 40);
    const u = {
      uTime: { value: 0 },
      uFlap: { value: still ? 0.35 : 1 },
      uFade: { value: 1 },
      uOpen: { value: 0 },
      uPx: { value: 1 },
      uMap: { value: new THREE.Texture() },
    };
    const paint = (vertexShader: string, fragmentShader: string) =>
      new THREE.ShaderMaterial({
        uniforms: u,
        vertexShader,
        fragmentShader,
        transparent: true,
        premultipliedAlpha: true,
        depthWrite: false,
        depthTest: false,
        side: THREE.DoubleSide,
      });

    const all = new THREE.Group();
    scene.add(all);
    const put = (o: THREE.Object3D, order: number) => {
      o.renderOrder = order;
      o.frustumCulled = false;
      all.add(o);
    };
    const rays = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 4.9), paint(flatVertex, rayFragment));
    rays.position.set(0, KEY_Y, -0.5);
    put(rays, 0);
    put(new THREE.Points(motes(showHelix), paint(moteVertex, moteFragment)), 1);
    const wing = new THREE.PlaneGeometry(W, H, 48, 48);
    const skin = paint(wingVertex, wingFragment);
    const left = new THREE.Mesh(wing, skin);
    const right = new THREE.Mesh(wing, skin);
    right.scale.x = -1;
    put(left, 2);
    put(right, 2);
    const key = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), paint(flatVertex, keyFragment));
    key.position.set(0, KEY_Y, 0.02);
    put(key, 3);

    let raf = 0;
    let visible = true;
    let ready = false;
    let gone = false;
    let w = 0;
    let h = 0;
    let away = 6;
    let p = progress?.current ?? 0;
    let last = 0;
    let slow = 0;
    const aim = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };

    const frame = (now: number) => {
      raf = 0;
      if (!ready || gone || !w || !h) return;
      // Modest GPUs: drop to one pixel per pixel after a run of slow frames.
      const gap = now - last;
      last = now;
      if (gap > 24 && gap < 200) slow++;
      else if (slow > 0) slow -= 0.5;
      if (slow > 40 && renderer.getPixelRatio() > 1) {
        slow = 0;
        renderer.setPixelRatio(1);
      }
      const t = still ? 0.35 : now / 1000;
      u.uTime.value = t;
      p += ((progress?.current ?? 0) - p) * (still ? 1 : 0.12);
      eased.x += (aim.x - eased.x) * 0.045;
      eased.y += (aim.y - eased.y) * 0.045;

      const dive = smooth(p, 0, 0.62);
      const rest = 1 - dive;
      const live = still ? 0 : rest;
      const facing = align === "left" ? 1 : -1;
      all.position.set(Math.sin(t * 0.5) * 0.05 * live, (Math.sin(t * 1.15 - 0.8) * 0.055 + Math.sin(t * 0.4) * 0.04) * live, 0);
      all.rotation.set(
        (-0.16 + Math.sin(t * 0.45) * 0.05 + eased.y * 0.16) * rest,
        (0.2 * facing + Math.sin(t * 0.31) * 0.16 + eased.x * 0.3) * rest,
        (0.1 * facing + Math.sin(t * 0.37) * 0.05) * rest,
      );
      // Fly at the keyhole until its light fills the view
      camera.position.set(0, KEY_Y * dive - 0.12 * rest, THREE.MathUtils.lerp(away, 0.34, dive));
      const wide = window.innerWidth >= 1024;
      const cx = wide ? (align === "left" ? 0.29 : 0.75) : align === "left" ? 0.5 : w >= 640 ? 0.62 : 0.5;
      const cy = wide ? 0.505 : align === "left" ? 0.22 : 0.255;
      camera.setViewOffset(w, h, (0.5 - cx) * w * rest, (0.5 - cy) * h * rest, w, h);
      u.uFade.value = 1 - smooth(p, 0.42, 0.62);
      u.uOpen.value = smooth(p, 0.4, 0.62) * 0.75;
      u.uPx.value = (renderer.domElement.height / 2) / Math.tan((camera.fov * Math.PI) / 360);
      renderer.render(scene, camera);
      if (visible && !still) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf && !gone) raf = requestAnimationFrame(frame);
    };

    new THREE.TextureLoader().load("/images/logo-wing.webp", (tex) => {
      if (gone) return tex.dispose();
      tex.anisotropy = 8;
      u.uMap.value = tex;
      ready = true;
      el.style.opacity = "1";
      wake();
    });

    const resize = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Butterfly width on the page: most of the open half, or the top of a phone
      const target =
        window.innerWidth >= 1024
          ? Math.min(w * 0.43, h * (align === "left" ? 0.62 : 0.76))
          : Math.min(w * (align === "left" ? 0.85 : 0.74), h * 0.335);
      away = ((W * 2) / target) * (h / 2) / Math.tan((camera.fov * Math.PI) / 360);
      wake();
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(el);
    const views = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting; // newest last
      if (visible) wake();
    });
    views.observe(el);
    const move = (e: PointerEvent) => {
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (!still) window.addEventListener("pointermove", move, { passive: true });
    // Without an animation loop, scrolling still has to move the picture on
    if (still) window.addEventListener("scroll", wake, { passive: true });

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      sizes.disconnect();
      views.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", wake);
      u.uMap.value.dispose();
      all.children.forEach((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress, align, showHelix]);

  return (
    <div
      ref={host}
      aria-hidden="true"
      data-align={align === "left" ? "left" : undefined}
      className={`butterfly ${className ?? ""}`}
    />
  );
}
