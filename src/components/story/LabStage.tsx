import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { clamp, lens, motes, rnd, smooth, type Mote } from "./matter";
import { SCENES, sceneOf, type Frame, type Scene } from "./scenes";

export interface StageState {
  step: number;
  aiView: boolean | null;
  audience: "clinician" | "patient";
}

const DOT = { blue: "#1f94cc", orchid: "#ab7eb7", grey: "#7aaad3" };
/** Seconds for one focus pull, and for a scene to play itself through. */
const PULL = 1.5;
const PLAY = 6;
const AWAY = 6; // camera distance

const LENS = /* glsl */ `
  uniform sampler2D tScene; uniform sampler2D tDepth;
  uniform vec2 uSize; uniform float uNear; uniform float uFar;
  uniform float uFocus; uniform float uBlur; uniform float uDot; uniform float uTime;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  // how far out of focus a point is; -1 for open background
  float circle(vec2 uv) {
    float d = textureLod(tDepth, uv, 0.0).r;
    if (d > 0.99999) return -1.0;
    float z = uNear * uFar / (uFar - d * (uFar - uNear));
    return clamp((abs(z - uFocus) - 0.75) / 2.6, 0.0, 1.0);
  }
`;
/** Depth of field, gathered at half size. */
const defocus = /* glsl */ `
  ${LENS}
  void main() {
    float most = 13.0 * uDot;
    vec4 sum = vec4(0.0); float weight = 0.0;
    float spin = hash(gl_FragCoord.xy) * 6.283;
    for (int i = 0; i < 16; i++) {
      float f = (float(i) + 0.5) / 16.0;
      float a = float(i) * 2.39996 + spin;
      float r = sqrt(f) * most * (1.0 + uBlur * 1.6);
      vec2 at = vUv + vec2(cos(a), sin(a)) * r / uSize;
      float w = smoothstep(r - 2.0, r + 1.0, (max(0.0, circle(at)) + uBlur * 2.6) * most);
      sum += textureLod(tScene, at, 1.5 + uBlur * 1.5) * w;
      weight += w;
    }
    gl_FragColor = weight > 0.01 ? sum / weight : textureLod(tScene, vUv, 1.0);
  }
`;
/** Print: focus, then light laid on white paper as colour. */
const finish = /* glsl */ `
  ${LENS}
  uniform sampler2D tSoft; uniform vec2 uCentre; uniform float uLight; uniform float uWarm;
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec4 mid = textureLod(tScene, vUv, 0.0);
    vec4 soft = texture2D(tSoft, vUv);
    float own = circle(vUv);
    float lost = smoothstep(0.0, 0.25, uBlur);
    vec4 scene = own < 0.0
      ? max(soft, mid * (1.0 - lost)) // points of light stay crisp in open space
      : mix(mid, soft, max(smoothstep(0.02, 0.3, own), lost));
    scene.a = clamp(scene.a, 0.0, 1.0);
    vec3 bloom = vec3(0.0);
    for (int i = 0; i < 4; i++) {
      float a = float(i) * 1.5708 + 0.6;
      vec2 o = vec2(cos(a), sin(a)) * uDot / uSize;
      bloom += max(vec3(0.0), textureLod(tScene, vUv + o * 8.0, 3.0).rgb - 0.35) * 0.09;
      bloom += max(vec3(0.0), textureLod(tScene, vUv + o * 30.0, 5.0).rgb - 0.12) * 0.09;
    }
    // soft wash of the wing colours behind the subject
    vec2 q = (gl_FragCoord.xy - uCentre * uSize) / uSize.y;
    float drift = noise(q * 2.2 + uTime * 0.03) * 0.6 + noise(q * 5.0 - uTime * 0.04) * 0.4;
    float beam = exp(-dot(q, q) * 4.2) * (0.5 + drift * 0.9);
    vec2 s = q - vec2(0.42, 0.36);
    vec3 paper = vec3(0.961, 0.976, 0.992);
    paper = mix(paper, mix(vec3(0.80, 0.90, 0.975), vec3(0.885, 0.85, 0.955), uWarm), beam * 0.85);
    paper = mix(paper, vec3(0.80, 0.915, 0.985), exp(-dot(s, s) * 5.0) * (0.35 + drift * 0.4));
    // on white, brighter light means denser colour
    float open = 1.0 - scene.a;
    vec3 glow = max(vec3(0.0), (scene.rgb - scene.a * 1.7) * open + bloom * 0.45) * uLight;
    float peak = max(glow.r, max(glow.g, glow.b));
    vec3 hue = glow / max(peak, 0.0001);
    // every light prints in the logo's own blues, violets and orchid
    vec3 ink = mix(vec3(0.07, 0.53, 0.78), vec3(0.42, 0.38, 0.72), smoothstep(0.12, 0.42, hue.r));
    ink = mix(ink, vec3(0.62, 0.38, 0.70), smoothstep(0.4, 0.75, hue.r));
    vec3 col = mix(paper, ink, (1.0 - exp(-peak * 1.9)) * 0.92);
    // solid things keep their own light
    vec3 body = scene.rgb / max(scene.a, 0.001) * 1.15;
    body = (body * (2.51 * body + 0.03)) / (body * (2.43 * body + 0.59) + 0.14);
    body = pow(clamp(body, 0.0, 1.0), vec3(1.0 / 2.2));
    col = mix(col, body, scene.a * uLight);
    col += (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.012;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/** Softboxes in a bright studio, for glass and metal to reflect. */
function studio() {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x8f9dbd);
  const box = (hex: number, power: number, at: [number, number, number], size: [number, number]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(...size),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    m.position.set(...at);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  box(0xeaf5ff, 9, [-5, 2.5, 3], [1.5, 6]);
  box(0x9fd6f7, 6, [5, 1.5, 1], [0.8, 6]);
  box(0xc79ad6, 3.5, [3, 0, -5], [3, 4]);
  box(0xffffff, 3, [0, 6, 1], [5, 2]);
  return room;
}

export default function LabStage({
  state,
  still = false,
  revision = "",
  className,
  layout = "stage",
}: {
  state: RefObject<StageState>;
  /** Draw single still frames (reduced motion). */
  still?: boolean;
  /** Changes when a still needs redrawing. */
  revision?: string;
  className?: string;
  /** "stage" leaves room for the text column; "fill" centres the scene. */
  layout?: "stage" | "fill";
}) {
  const host = useRef<HTMLDivElement>(null);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    } catch {
      return; // no WebGL: the chapter text stands on its own
    }
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    const notes = document.createElement("canvas");
    notes.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
    el.append(renderer.domElement, notes);
    const pen = notes.getContext("2d")!;

    const world = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = studio();
    const env = pmrem.fromScene(room, 0.01);
    world.environment = env.texture;
    const camera = new THREE.PerspectiveCamera(42, 1, 0.3, 24);
    const place = new THREE.Group(); // size on the page
    const lean = new THREE.Group(); // answers the pointer
    place.add(lean);
    world.add(place);
    // Matter adrift in the medium, near and far
    const dust = motes(
      Array.from({ length: 320 }, (_, i): Mote => ({
        a: new THREE.Vector3((rnd(i, 1) - 0.5) * 11, (rnd(i, 2) - 0.5) * 6, 2.6 - rnd(i, 3) * 8),
        r: 0.006 + rnd(i, 4) ** 3 * 0.022,
        hex: rnd(i, 5) > 0.35 ? 0x7fb8e6 : 0xb98ccf,
      })),
      { gain: 0.5, twinkle: 0.5 },
    );
    world.add(dust);

    const target = new THREE.WebGLRenderTarget(2, 2, {
      type: THREE.HalfFloatType,
      samples: 4,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
      depthTexture: new THREE.DepthTexture(2, 2, THREE.UnsignedIntType),
    });
    const half = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, depthBuffer: false });
    const uniforms = {
      tScene: { value: target.texture },
      tDepth: { value: target.depthTexture },
      tSoft: { value: half.texture },
      uSize: { value: new THREE.Vector2() },
      uCentre: { value: new THREE.Vector2(0.5, 0.5) },
      uNear: { value: camera.near },
      uFar: { value: camera.far },
      uFocus: lens.uFocus,
      uBlur: { value: 0 },
      uLight: { value: 1 },
      uWarm: { value: 0 },
      uDot: { value: 1 },
      uTime: { value: 0 },
    };
    const pass = (fragmentShader: string) =>
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
        fragmentShader,
        depthTest: false,
        depthWrite: false,
      });
    const blur = pass(defocus);
    const film = pass(finish);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), film);
    screen.frustumCulled = false;
    const projector = new THREE.Scene();
    projector.add(screen);

    // Scenes are built the first time they are needed.
    const built: (Scene | null)[] = SCENES.map(() => null);
    const need = (k: number) => {
      let scene = built[k];
      if (!scene) {
        scene = SCENES[k]();
        scene.root.visible = false;
        lean.add(scene.root);
        built[k] = scene;
      }
      return scene;
    };

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    // Steps play in time, not scroll distance, so nothing is ever left half drawn.
    let now = sceneOf(state.current.step);
    let next = now;
    let pull = 1; // 0 to 0.5 loses focus on the old scene, 0.5 to 1 finds the new one
    let played = still ? 1 : 0;
    let last = 0;
    let slow = 0;
    let warm = 0; // scenes prepared so far
    const aim = { x: 0, y: 0 };
    const turn = { x: 0, y: 0, speed: 0, held: false };
    const tilt = { x: 0, y: 0 };
    const spot = new THREE.Vector3();

    const fit = () => {
      const size = renderer.getDrawingBufferSize(new THREE.Vector2());
      target.setSize(size.x, size.y);
      half.setSize(Math.ceil(size.x / 2), Math.ceil(size.y / 2));
      uniforms.uSize.value.copy(size);
      uniforms.uDot.value = size.y / 900;
    };
    /** The lens is shared by all stages on the page, so set it before each draw. */
    const focus = (time: number) => {
      lens.uTime.value = time;
      lens.uPx.value = (uniforms.uSize.value.y / 2) / Math.tan((camera.fov * Math.PI) / 360);
      lens.uFocus.value = camera.position.z;
    };
    const shoot = () => {
      renderer.setRenderTarget(target);
      renderer.clear();
      renderer.render(world, camera);
      screen.material = blur;
      renderer.setRenderTarget(half);
      renderer.render(projector, camera);
      screen.material = film;
      renderer.setRenderTarget(null);
      renderer.render(projector, camera);
    };

    const draw = (ms: number) => {
      raf = 0;
      if (!w || !h) return;
      // Modest GPUs: trade resolution for smoothness after a run of slow frames.
      const gap = ms - last;
      last = ms;
      if (warm < SCENES.length) slow = 0; // still preparing scenes
      else if (gap > 24 && gap < 400) slow++;
      else if (slow > 0) slow -= 0.5;
      if (slow > 40 && renderer.getPixelRatio() > 0.8) {
        slow = 0;
        renderer.setPixelRatio(renderer.getPixelRatio() > 1 ? 1 : 0.8);
        fit();
      }

      const dt = Math.min(gap, 90) / 1000;
      const { step, aiView, audience } = state.current;
      const want = sceneOf(step);
      if (still) now = next = want;
      else if (want !== next) {
        next = want;
        if (pull >= 0.5) pull = Math.max(0, 1 - pull) * 0.999; // turn back from wherever focus is
      }
      if (!still && pull < 1) {
        const from = pull;
        pull = Math.min(1, pull + dt / PULL);
        if (from < 0.5 && pull >= 0.5) {
          now = next;
          played = 0;
        }
        if (now !== next && pull >= 0.5) pull = 0.499;
      }
      if (now === next && !still) played = Math.min(1, played + dt / PLAY);
      const lost = pull < 1 ? 1 - Math.abs(pull * 2 - 1) : 0;

      if (!turn.held) {
        turn.x += turn.speed;
        turn.speed *= 0.94;
        turn.x *= lost > 0 ? 0.9 : 0.99; // settles back to its best side
        turn.y *= 0.96;
      }
      tilt.x += (aim.x - tilt.x) * 0.03;
      tilt.y += (aim.y - tilt.y) * 0.03;
      lean.rotation.set(tilt.y * 0.06 + turn.y, tilt.x * 0.12 + turn.x, 0);

      const time = still ? 4 : ms / 1000;
      const scene = need(now);
      built.forEach((b) => b && (b.root.visible = b === scene));
      const frame: Frame = { time, step, p: played, still, aiView, audience };
      scene.update(frame);
      // Always moving in, slowly: through the old scene and into the new one
      const ease = smooth(lost);
      lean.position.z = pull < 0.5 ? ease * 1.3 : pull < 1 ? -ease * 1.5 : 0;
      camera.position.z = AWAY;
      dust.rotation.z = time * 0.008;
      dust.position.z = lean.position.z * 0.7;
      focus(time);
      const u = uniforms;
      u.uBlur.value = ease;
      u.uLight.value = 1 - smooth(clamp(lost * 1.7 - 0.7));
      u.uWarm.value += (step / 11 - u.uWarm.value) * (still ? 1 : 0.03);
      u.uTime.value = time;
      shoot();

      pen.clearRect(0, 0, w, h);
      const seen = clamp(1 - lost * 4) * (now === next ? 1 : 0);
      if (seen > 0) {
        pen.font = `500 ${w < 640 ? 12.5 : 14}px Archivo, sans-serif`;
        for (const label of scene.labels?.(frame) ?? []) {
          spot.copy(label.at).applyMatrix4(scene.root.matrixWorld).project(camera);
          const wide = pen.measureText(label.text).width + 34;
          const left = clamp(((spot.x + 1) / 2) * w - wide / 2, 12, w - wide - 12);
          const top = ((1 - spot.y) / 2) * h - 15;
          pen.globalAlpha = seen;
          pen.fillStyle = "rgba(255,255,255,0.9)";
          pen.strokeStyle = "rgba(87,74,142,0.22)";
          pen.beginPath();
          pen.roundRect(left, top, wide, 30, [12, 4, 12, 4]);
          pen.fill();
          pen.stroke();
          pen.fillStyle = DOT[label.ink];
          pen.beginPath();
          pen.arc(left + 14, top + 15, 3, 0, Math.PI * 2);
          pen.fill();
          pen.fillStyle = "#211a42";
          pen.fillText(label.text, left + 24, top + 20);
        }
      }
      if (!still && visible) raf = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    redraw.current = wake;

    // Prepare every scene while the page is idle, so no transition has to wait.
    // Each is really drawn once, into a single pixel, before the visitor arrives.
    let idle = 0;
    let gone = false;
    const later = (run: () => void) => {
      idle = window.setTimeout(() => {
        if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 600 });
        else run();
      }, 120);
    };
    const prepare = () => {
      if (gone) return;
      if (w && h) {
        const scene = need(warm++);
        const shown = built.map((b) => b?.root.visible);
        built.forEach((b) => b && (b.root.visible = b === scene));
        scene.update({ time: 0, step: 0, p: 1, still: false, aiView: null, audience: "clinician" });
        focus(0);
        target.scissorTest = true;
        target.scissor.set(0, 0, 1, 1);
        renderer.setRenderTarget(target);
        renderer.render(world, camera);
        renderer.setRenderTarget(null);
        target.scissorTest = false;
        built.forEach((b, i) => b && (b.root.visible = shown[i] ?? false));
      }
      if (warm < SCENES.length) later(prepare);
    };
    if (!still) later(prepare);

    const resize = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      if (!w || !h) return;
      const wide = w >= 1024;
      const stage = layout === "stage";
      const cx = stage && wide ? w * 0.7 : w / 2;
      const cy = stage ? (wide ? h * 0.5 - 14 : h * (h < 720 ? 0.26 : 0.3)) : h / 2;
      const unit = stage
        ? wide
          ? Math.min(w * 0.235, (h - 200) / 2.1)
          : Math.min(w * 0.42, h * (h < 720 ? 0.165 : 0.2))
        : Math.min(w, h) * 0.42;
      renderer.setSize(w, h, false);
      fit();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      notes.width = w * dpr;
      notes.height = h * dpr;
      pen.setTransform(dpr, 0, 0, dpr, 0, 0);
      camera.aspect = w / h;
      // Shift the lens, not the subject, so off-centre scenes keep true perspective.
      camera.setViewOffset(w, h, w / 2 - cx, h / 2 - cy, w, h);
      camera.position.z = AWAY;
      camera.updateProjectionMatrix();
      uniforms.uCentre.value.set(cx / w, 1 - cy / h);
      const perPixel = (2 * AWAY * Math.tan((camera.fov * Math.PI) / 360)) / h;
      place.scale.setScalar(unit * perPixel);
      place.userData.unit = unit;
      wake();
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(el);
    // Stop animating while the story is off screen.
    const views = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting; // newest last
      if (visible) wake();
    });
    views.observe(el);
    const move = (e: PointerEvent) => {
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    // Drag to turn the subject; a flick carries on a little.
    const grab = (e: PointerEvent) => {
      if (e.button !== 0) return;
      turn.held = true;
      turn.speed = 0;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const drag = (e: PointerEvent) => {
      if (!turn.held) return;
      const unit = place.userData.unit as number;
      turn.speed = (e.movementX / unit) * 0.7;
      turn.x = clamp(turn.x + turn.speed, -2.6, 2.6);
      turn.y = clamp(turn.y + (e.movementY / unit) * 0.45, -0.5, 0.5);
    };
    const drop = () => {
      turn.held = false;
      el.style.cursor = "";
    };
    if (!still) {
      window.addEventListener("pointermove", move, { passive: true });
      el.addEventListener("pointerdown", grab);
      el.addEventListener("pointermove", drag);
      el.addEventListener("pointerup", drop);
      el.addEventListener("pointercancel", drop);
    }
    // Pictures inside scenes (the logo) arrive a moment after a still is drawn.
    const late = still ? window.setTimeout(wake, 900) : 0;

    return () => {
      gone = true;
      clearTimeout(idle);
      cancelAnimationFrame(raf);
      clearTimeout(late);
      redraw.current = () => {};
      sizes.disconnect();
      views.disconnect();
      window.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", grab);
      el.removeEventListener("pointermove", drag);
      el.removeEventListener("pointerup", drop);
      el.removeEventListener("pointercancel", drop);
      for (const top of [world, projector, room])
        top.traverse((o) => {
          const mesh = o as THREE.Mesh;
          mesh.geometry?.dispose();
          for (const mat of [mesh.material].flat())
            if (mat) {
              (mat as THREE.MeshStandardMaterial).map?.dispose();
              mat.dispose();
            }
          if (o instanceof THREE.InstancedMesh) o.dispose();
        });
      target.depthTexture?.dispose();
      target.dispose();
      half.dispose();
      blur.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      notes.remove();
    };
  }, [state, still, layout]);

  useEffect(() => redraw.current(), [revision]);

  return <div ref={host} aria-hidden="true" className={className} />;
}
