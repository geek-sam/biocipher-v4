import React, { useEffect, useRef } from "react";

interface HelixDrop {
  u: number; // 0..1 along helix length
  strand: 0 | 1;
  angle: number; // base angle around axis
  radialFactor: number; // 1 for backbone, <1 for base-pair arms, >1 for stray
  yOff: number; // slight stray offset
  xOff: number;
  zOff: number;
  size: number;
  isRung: boolean;
  isStray: boolean;
  colorMix: number; // 0 = sky/azure, 1 = orchid/plum
  baseAlpha: number;
}

interface Mote {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  size: number;
  hue: number; // 0..1 sky -> orchid
  phaseX: number;
  phaseY: number;
  phaseA: number;
  baseAlpha: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

const HELIX_GROOVE_PHASE = Math.PI * 0.82; // Authentic B-DNA major/minor groove (matches HelixScene.tsx)
const HELIX_TURNS = 3.1;

function seededRand(seed: number) {
  const v = Math.sin(seed * 91.7 + 17.3) * 43758.5453;
  return v - Math.floor(v);
}

function mixRgb(a: [number, number, number], b: [number, number, number], t: number) {
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return [r, g, bl] as const;
}

// BioCipher Home page dew/pollen palette (HelixScene & ButterflyScene)
const SKY_RGB: [number, number, number] = [38, 158, 219];
const ORCHID_RGB: [number, number, number] = [153, 107, 189];

function buildHelixDrops(isSmall: boolean): HelixDrop[] {
  const drops: HelixDrop[] = [];
  const beads = isSmall ? 84 : 124;

  // Sugar-phosphate backbones
  for (let strand = 0 as 0 | 1; strand < 2; strand = (strand + 1) as 0 | 1) {
    const phase = strand * HELIX_GROOVE_PHASE;
    for (let i = 0; i < beads; i++) {
      const u = i / (beads - 1);
      const k = i + strand * 500;
      const angle = u * HELIX_TURNS * Math.PI * 2 + phase;
      const size = 4.6 + Math.pow(seededRand(k), 3) * 4.2;

      drops.push({
        u,
        strand,
        angle,
        radialFactor: 1,
        xOff: 0,
        yOff: 0,
        zOff: 0,
        size,
        isRung: false,
        isStray: false,
        colorMix: strand === 0 ? 0.08 : 0.92,
        baseAlpha: 0.92,
      });

      // Tiny stray dew droplets clinging near the strand
      if (seededRand(k + 7) > 0.72) {
        drops.push({
          u,
          strand,
          angle: angle + (seededRand(k + 1) - 0.5) * 0.3,
          radialFactor: 1.05 + (seededRand(k + 2) - 0.4) * 0.28,
          xOff: (seededRand(k + 3) - 0.5) * 18,
          yOff: (seededRand(k + 4) - 0.5) * 20,
          zOff: (seededRand(k + 5) - 0.5) * 18,
          size: 1.5 + seededRand(k + 6) * 2.2,
          isRung: false,
          isStray: true,
          colorMix: strand === 0 ? 0.14 : 0.86,
          baseAlpha: 0.7,
        });
      }
    }
  }

  // Base-pair rungs: two arms of smaller droplets meeting in the center
  const rungs = isSmall ? 22 : 30;
  for (let j = 0; j < rungs; j++) {
    const u = (j + 0.5) / rungs;
    const baseA = u * HELIX_TURNS * Math.PI * 2;
    const steps = 10;
    for (let k = 1; k < steps; k++) {
      const t = k / steps;
      const taper = 2.6 + Math.sin(Math.abs(t - 0.5) * Math.PI) * 1.4;
      drops.push({
        u,
        strand: t < 0.5 ? 0 : 1,
        angle: baseA,
        radialFactor: t, // interpolates from strand 0 -> strand 1
        xOff: 0,
        yOff: 0,
        zOff: 0,
        size: taper,
        isRung: true,
        isStray: false,
        colorMix: t,
        baseAlpha: 0.78,
      });
    }
  }

  return drops;
}

/**
 * Realistic 3D-projected dew-drop B-DNA double helix paired with soft floating
 * pollen/dew motes inspired by BioCipher's Home page HelixScene & ButterflyScene.
 */
const BioNetworkBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = 0;
    let time = 0;

    const mouse = { x: 0.5, y: 0.5, px: -9999, py: -9999, active: false };
    const aim = { rotY: 0, tiltZ: 0 };
    const ripples: Ripple[] = [];
    let drops: HelixDrop[] = [];
    let motes: Mote[] = [];

    const seedScene = () => {
      const isSmall = width < 768;
      drops = buildHelixDrops(isSmall);

      const moteCount = isSmall ? 65 : 120;
      motes = Array.from({ length: moteCount }, (_, i) => {
        const bx = Math.random() * width;
        const by = Math.random() * height;
        return {
          x: bx,
          y: by,
          ox: bx,
          oy: by,
          vx: 0,
          vy: 0,
          size: 1.6 + Math.pow(Math.random(), 2.8) * 6.8,
          hue: Math.random(),
          phaseX: seededRand(i * 3.1) * Math.PI * 2,
          phaseY: seededRand(i * 5.7) * Math.PI * 2,
          phaseA: seededRand(i * 7.3) * Math.PI * 2,
          baseAlpha: 0.25 + seededRand(i * 2.3) * 0.42,
        };
      });
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedScene();
    };

    const drawDewBead = (
      x: number,
      y: number,
      r: number,
      colorMix: number,
      alpha: number,
      shimmer: number,
    ) => {
      if (r < 0.4 || alpha <= 0.01) return;
      const [cr, cg, cb] = mixRgb(SKY_RGB, ORCHID_RGB, colorMix);

      ctx.save();
      ctx.globalAlpha = Math.min(1, alpha);

      // Glassy dew sphere with top-left specular highlight & soft rim caustic
      const grad = ctx.createRadialGradient(
        x - r * 0.34,
        y - r * 0.36,
        r * 0.08,
        x,
        y,
        r,
      );
      grad.addColorStop(0, `rgba(255, 255, 255, ${0.92 + shimmer * 0.08})`);
      grad.addColorStop(0.28, `rgba(${Math.min(255, cr + 78)}, ${Math.min(255, cg + 68)}, ${Math.min(255, cb + 58)}, 0.85)`);
      grad.addColorStop(0.72, `rgba(${cr}, ${cg}, ${cb}, ${0.78 + shimmer * 0.16})`);
      grad.addColorStop(1, `rgba(${Math.max(0, cr - 28)}, ${Math.max(0, cg - 24)}, ${Math.max(0, cb - 14)}, 0.92)`);

      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Tiny crisp lamp highlight on larger drops
      if (r > 3.2) {
        ctx.beginPath();
        ctx.arc(x - r * 0.32, y - r * 0.34, r * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${0.75 + shimmer * 0.25})`;
        ctx.fill();
      }

      ctx.restore();
    };

    const renderFrame = () => {
      time += reduceMotion ? 0 : 0.016;
      ctx.clearRect(0, 0, width, height);

      // Smoothly ease 3D helix orientation toward mouse hover
      const targetRotY = mouse.active ? (mouse.x - 0.5) * 0.75 : 0;
      const targetTiltZ = mouse.active ? (mouse.y - 0.5) * 0.18 : 0;
      aim.rotY += (targetRotY - aim.rotY) * 0.06;
      aim.tiltZ += (targetTiltZ - aim.tiltZ) * 0.06;

      // Soft ambient wing-tinted haze on the right side
      const ambient = ctx.createRadialGradient(
        width * 0.78,
        height * 0.45,
        20,
        width * 0.78,
        height * 0.45,
        Math.max(width, height) * 0.58,
      );
      ambient.addColorStop(0, "rgba(149, 212, 246, 0.24)");
      ambient.addColorStop(0.45, "rgba(205, 163, 216, 0.15)");
      ambient.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = ambient;
      ctx.fillRect(0, 0, width, height);

      // 1. Back/ambient floating pollen & dew motes (ButterflyScene style)
      for (const m of motes) {
        if (!reduceMotion) {
          const driftX = Math.sin(time * 0.42 + m.phaseX) * 18;
          const driftY = Math.cos(time * 0.34 + m.phaseY) * 14;
          let targetX = m.ox + driftX;
          let targetY = m.oy + driftY;

          // Gentle buoyant dispersion around cursor
          if (mouse.active) {
            const dx = m.x - mouse.px;
            const dy = m.y - mouse.py;
            const dist = Math.hypot(dx, dy);
            const radius = 150;
            if (dist > 0.1 && dist < radius) {
              const push = ((radius - dist) / radius) * 34;
              targetX += (dx / dist) * push;
              targetY += (dy / dist) * push;
            }
          }

          m.vx = (m.vx + (targetX - m.x) * 0.04) * 0.82;
          m.vy = (m.vy + (targetY - m.y) * 0.04) * 0.82;
          m.x += m.vx;
          m.y += m.vy;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(time * 1.1 + m.phaseA);
        const alpha = m.baseAlpha * twinkle;
        drawDewBead(m.x, m.y, m.size, m.hue, alpha, 0);
      }

      // 2. Project & depth-sort the 3D dew-drop B-DNA helix
      const cx = width * (width < 768 ? 0.78 : 0.79);
      const cy = height * 0.5;
      const helixLen = height * 1.24;
      const helixRadius = width < 768 ? 68 : Math.min(138, width * 0.1);
      const tilt = -0.34 + aim.tiltZ; // graceful diagonal lean
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const spin = time * 0.34 + aim.rotY;
      const fov = 760;

      const projected: {
        sx: number;
        sy: number;
        sr: number;
        depth: number;
        colorMix: number;
        alpha: number;
        shimmer: number;
      }[] = [];

      for (const d of drops) {
        let lx: number;
        let ly = (d.u - 0.5) * helixLen + d.yOff;
        let lz: number;

        if (d.isRung) {
          const a0 = d.angle + spin;
          const a1 = a0 + HELIX_GROOVE_PHASE;
          const x0 = Math.cos(a0) * helixRadius;
          const z0 = Math.sin(a0) * helixRadius;
          const x1 = Math.cos(a1) * helixRadius;
          const z1 = Math.sin(a1) * helixRadius;
          lx = x0 + (x1 - x0) * d.radialFactor;
          lz = z0 + (z1 - z0) * d.radialFactor;
        } else {
          const a = d.angle + spin;
          lx = Math.cos(a) * helixRadius * d.radialFactor + d.xOff;
          lz = Math.sin(a) * helixRadius * d.radialFactor + d.zOff;
        }

        // Apply subtle diagonal Z-tilt
        const tx = lx * cosT - ly * sinT;
        const ty = lx * sinT + ly * cosT;

        // Perspective projection
        const distCam = fov + lz + 260;
        const persp = fov / Math.max(180, distCam);
        const sx = cx + tx * persp;
        const sy = cy + ty * persp;
        const sr = d.size * persp * (width < 768 ? 0.78 : 1.0);

        // Depth fade: front beads crisp & bright, back beads soft & airy
        const depthNorm = Math.max(0, Math.min(1, (lz + helixRadius) / (helixRadius * 2)));
        let alpha = d.baseAlpha * (0.28 + depthNorm * 0.72);
        let shimmer = 0;

        // Mouse hover highlights nearby helix droplets
        if (mouse.active) {
          const md = Math.hypot(mouse.px - sx, mouse.py - sy);
          if (md < 140) {
            const lift = 1 - md / 140;
            shimmer = lift;
            alpha = Math.min(1, alpha + lift * 0.35);
          }
        }

        projected.push({
          sx,
          sy,
          sr: sr * (1 + shimmer * 0.18),
          depth: lz,
          colorMix: d.colorMix,
          alpha,
          shimmer,
        });
      }

      // Draw far-to-near for true 3D occlusion
      projected.sort((a, b) => a.depth - b.depth);
      for (const p of projected) {
        drawDewBead(p.sx, p.sy, p.sr, p.colorMix, p.alpha, p.shimmer);
      }

      // 3. Soft click dew ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 3.2;
        r.alpha -= 0.015;
        if (r.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(38, 158, 219, ${r.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      if (!reduceMotion) {
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.px = e.clientX - rect.left;
      mouse.py = e.clientY - rect.top;
      mouse.x = Math.max(0, Math.min(1, mouse.px / Math.max(1, width)));
      mouse.y = Math.max(0, Math.min(1, mouse.py / Math.max(1, height)));
      mouse.active = true;
    };

    const handleLeave = () => {
      mouse.active = false;
    };

    const handleDown = (e: PointerEvent) => {
      if (reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      const rx = e.clientX - rect.left;
      const ry = e.clientY - rect.top;
      ripples.push({ x: rx, y: ry, radius: 14, alpha: 0.48 });
      for (const m of motes) {
        const dx = m.x - rx;
        const dy = m.y - ry;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.1 && dist < 190) {
          const force = (1 - dist / 190) * 14;
          m.vx += (dx / dist) * force;
          m.vy += (dy / dist) * force;
        }
      }
    };

    const parent = canvas.parentElement;
    resize();
    renderFrame();

    const observer = new ResizeObserver(resize);
    if (parent) {
      observer.observe(parent);
      parent.addEventListener("pointermove", handleMove);
      parent.addEventListener("pointerleave", handleLeave);
      parent.addEventListener("pointerdown", handleDown);
    }

    return () => {
      window.cancelAnimationFrame(animId);
      observer.disconnect();
      if (parent) {
        parent.removeEventListener("pointermove", handleMove);
        parent.removeEventListener("pointerleave", handleLeave);
        parent.removeEventListener("pointerdown", handleDown);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};

export default BioNetworkBackground;
