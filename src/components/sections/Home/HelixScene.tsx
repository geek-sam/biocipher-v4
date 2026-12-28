import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";

/**
 * A double helix made of dew. Every drop is a tiny lens: like real dew on a
 * stem, it holds an upside-down picture of the flower behind it.
 */
const vertex = /* glsl */ `
  attribute float aAlong;
  attribute float aStrand;
  uniform float uGrow;
  varying vec3 vN;
  varying vec3 vView;
  varying vec2 vCentre;
  varying float vStrand;
  varying float vDepth;
  void main() {
    // Drops condense from the middle of the strand outwards.
    float grow = smoothstep(0.0, 0.35, uGrow * 1.35 - abs(aAlong - 0.5) * 2.0);
    vec4 centre = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    vec4 mv = modelViewMatrix * instanceMatrix * vec4(position * grow, 1.0);
    vN = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * normal);
    vView = normalize(-mv.xyz);
    vCentre = centre.xy / max(0.5, -centre.z);
    vStrand = aStrand;
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec2 uFade;
  varying vec3 vN;
  varying vec3 vView;
  varying vec2 vCentre;
  varying float vStrand;
  varying float vDepth;
  void main() {
    vec3 n = normalize(vN);
    float facing = clamp(dot(n, vView), 0.0, 1.0);
    // Inverted lens image, centred on the bloom in the photograph
    vec2 uv = vec2(0.44, 0.60) - n.xy * vec2(0.27, 0.46) + vCentre * 0.22;
    vec3 seen = texture2D(uMap, clamp(uv, 0.01, 0.99)).rgb;
    vec3 sky = vec3(0.42, 0.76, 0.96);
    vec3 orchid = vec3(0.76, 0.56, 0.82);
    vec3 tint = mix(sky, orchid, vStrand);
    vec3 col = seen * 1.25 + tint * 0.10;
    float edge = 1.0 - facing;
    col *= 1.0 - 0.55 * smoothstep(0.35, 0.8, edge);
    col += tint * pow(edge, 2.6) * 1.15;
    // caustic: light gathers on the side away from the lamp
    col += tint * 0.55 * pow(clamp(dot(n, normalize(vec3(0.5, -0.75, 0.35))), 0.0, 1.0), 3.0);
    vec3 r = reflect(-vView, n);
    float lamp = pow(clamp(dot(r, normalize(vec3(-0.5, 0.8, 0.6))), 0.0, 1.0), 70.0);
    float window = pow(clamp(dot(r, normalize(vec3(0.8, 0.25, 0.5))), 0.0, 1.0), 24.0);
    col += vec3(1.0) * lamp * 1.4 + sky * window * 0.35;
    float far = smoothstep(uFade.x, uFade.y, vDepth);
    float near = smoothstep(0.25, 1.1, vDepth);
    gl_FragColor = vec4(mix(col, vec3(0.13, 0.10, 0.26), far * 0.85), near);
  }
`;

const RADIUS = 1.35;
const LENGTH = 17;
const TURNS = 3.6;

function buildHelix(small: boolean) {
  const drops: { p: THREE.Vector3; s: number; along: number; strand: number }[] = [];
  const rand = (i: number) => {
    const v = Math.sin(i * 91.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const at = (u: number, phase: number) => {
    const a = u * TURNS * Math.PI * 2 + phase;
    return new THREE.Vector3(Math.cos(a) * RADIUS, (u - 0.5) * LENGTH, Math.sin(a) * RADIUS);
  };
  const beads = small ? 120 : 170;
  for (let strand = 0; strand < 2; strand++) {
    for (let i = 0; i < beads; i++) {
      const u = i / (beads - 1);
      const k = i + strand * 500;
      const p = at(u, strand * Math.PI * 0.82);
      drops.push({ p, s: 0.115 + rand(k) ** 3 * 0.12, along: u, strand });
      // stray droplets clinging to the strand
      if (rand(k + 7) > 0.72) {
        const off = new THREE.Vector3(rand(k + 1) - 0.5, rand(k + 2) - 0.5, rand(k + 3) - 0.5);
        drops.push({
          p: p.clone().add(off.multiplyScalar(0.85)),
          s: 0.02 + rand(k + 4) * 0.045,
          along: u,
          strand,
        });
      }
    }
  }
  // Base pairs: two arms of drops that nearly touch in the middle
  const rungs = 36;
  for (let j = 0; j < rungs; j++) {
    const u = (j + 0.5) / rungs;
    const a = at(u, 0);
    const b = at(u, Math.PI * 0.82);
    const steps = 11;
    for (let k = 1; k < steps; k++) {
      const t = k / steps;
      const s = 0.05 + Math.sin(Math.abs(t - 0.5) * Math.PI) * 0.028;
      drops.push({ p: a.clone().lerp(b, t), s, along: u, strand: t < 0.5 ? 0 : 1 });
    }
  }
  return drops;
}

export default function HelixScene({
  progress,
  className,
}: {
  /** 0 at the top of the page, 1 once the camera is inside the helix. */
  progress: RefObject<number>;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return; // no WebGL: the photograph underneath still carries the hero
    }
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    el.append(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    const drops = buildHelix(small);
    const uniforms = {
      uMap: { value: new THREE.Texture() },
      uGrow: { value: still ? 2 : 0 },
      uFade: { value: new THREE.Vector2(12, 24) },
    };
    const material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms,
      transparent: true,
    });
    const spin = new THREE.Group();
    // Large beads carry a readable picture; the rest get by on fewer triangles.
    const layers = [
      { set: drops.filter((d) => d.s >= 0.1), geo: new THREE.SphereGeometry(1, 30, 20) },
      { set: drops.filter((d) => d.s < 0.1), geo: new THREE.SphereGeometry(1, 16, 12) },
    ].map(({ set, geo }) => {
      const floats = (pick: (d: (typeof set)[number]) => number) =>
        new THREE.InstancedBufferAttribute(new Float32Array(set.map(pick)), 1);
      geo.setAttribute("aAlong", floats((d) => d.along));
      geo.setAttribute("aStrand", floats((d) => d.strand));
      const mesh = new THREE.InstancedMesh(geo, material, set.length);
      const m = new THREE.Matrix4();
      set.forEach((d, i) => {
        m.makeScale(d.s, d.s, d.s).setPosition(d.p);
        mesh.setMatrixAt(i, m);
      });
      mesh.frustumCulled = false;
      spin.add(mesh);
      return mesh;
    });
    const lean = new THREE.Group();
    lean.add(spin);
    scene.add(lean);

    let raf = 0;
    let visible = true;
    let ready = false;
    let gone = false;
    let started = 0;
    let p = progress.current ?? 0;
    let last = 0;
    let slow = 0;
    const aim = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };

    const frame = (now: number) => {
      raf = 0;
      if (!ready) return;
      started ||= now;
      // Modest GPUs: drop to one pixel per pixel after a run of slow frames.
      const gap = now - last;
      last = now;
      if (gap > 24 && gap < 120) slow++;
      else if (slow > 0) slow -= 0.5;
      if (slow > 40 && renderer.getPixelRatio() > 1) {
        slow = 0;
        renderer.setPixelRatio(1);
      }
      const t = still ? 6 : (now - started) / 1000;
      if (!still) uniforms.uGrow.value = Math.min(2, t * 0.8);
      p += ((progress.current ?? 0) - p) * (still ? 1 : 0.12);
      eased.x += (aim.x - eased.x) * 0.045;
      eased.y += (aim.y - eased.y) * 0.045;

      const dive = p * p * (3 - 2 * p);
      const portrait = camera.aspect < 0.9;
      const home = portrait ? 1.5 : 3.1;
      lean.position.set(home * (1 - dive), (portrait ? 2.6 : 0.2) * (1 - dive), 0);
      lean.rotation.set(
        0.16 + eased.y * 0.16,
        eased.x * 0.22,
        THREE.MathUtils.lerp(portrait ? 0.95 : 0.72, 1.35, dive),
      );
      spin.rotation.y = t * 0.14 + dive * 2.2;
      camera.position.z = THREE.MathUtils.lerp(portrait ? 19 : 15.5, 2.3, dive);
      uniforms.uFade.value.set(camera.position.z - 1, camera.position.z + 6);

      renderer.render(scene, camera);
      if (visible && !still) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    new THREE.TextureLoader().load("/hero-flower-lens.jpg", (tex) => {
      if (gone) return tex.dispose(); // left the page before it loaded
      uniforms.uMap.value = tex;
      ready = true;
      wake();
    });

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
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

    return () => {
      gone = true;
      ready = false;
      cancelAnimationFrame(raf);
      sizes.disconnect();
      views.disconnect();
      window.removeEventListener("pointermove", move);
      uniforms.uMap.value.dispose();
      layers.forEach((mesh) => {
        mesh.geometry.dispose();
        mesh.dispose();
      });
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return <div ref={host} aria-hidden="true" className={className} />;
}
