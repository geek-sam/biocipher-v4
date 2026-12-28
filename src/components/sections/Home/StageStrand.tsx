import { useEffect, useRef } from "react";

/** Drawn on a 620 by 120 sheet, scaled to the card. */
const SHEET = { w: 620, h: 120, left: 10, mid: 60, swing: 37 };
const STAGES = 6;
const at = (stage: number) => 50 + stage * 100;
const TRAVEL = 1500; // ms for the marker to reach its stage

type RGB = [number, number, number];
const BLUE: RGB = [39, 165, 222];
const ORCHID: RGB = [171, 126, 183];
const PALE: RGB = [176, 193, 218];
const ink = (c: RGB, lit: number, alpha: number) =>
  `rgba(${c.map((v, i) => Math.round(PALE[i] + (v - PALE[i]) * lit)).join(",")},${alpha})`;
const smooth = (v: number) => {
  const t = Math.min(1, Math.max(0, v));
  return t * t * (3 - 2 * t);
};

/**
 * A turning double helix. The marker travels from the last stage to this one,
 * and the strand takes its colour as the marker reads past it.
 */
export default function StageStrand({
  stage,
  from,
  running,
}: {
  stage: number;
  /** Stage the marker sets out from; -1 is the start of the strand. */
  from: number;
  /** Only the open card animates. */
  running: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const pen = el?.getContext("2d");
    if (!el || !pen || !running) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;
    let scale = 1;
    let start = 0; // set when first seen, so the journey is never missed

    const dot = (x: number, y: number, r: number, fill: string) => {
      pen.fillStyle = fill;
      pen.beginPath();
      pen.arc(x, y, r, 0, Math.PI * 2);
      pen.fill();
    };

    const draw = (now: number) => {
      raf = 0;
      start ||= now;
      const time = still ? 0 : now / 1000;
      const trip = still ? 1 : smooth((now - start - 250) / TRAVEL);
      const marker = at(from) + (at(stage) - at(from)) * trip;

      pen.setTransform(scale, 0, 0, scale, SHEET.left * scale, 0);
      pen.clearRect(-SHEET.left, 0, SHEET.w, SHEET.h);

      const beads: { x: number; y: number; z: number; c: RGB; lit: number; near: number; a: number }[] = [];
      for (let x = 0; x <= 600; x += 8) {
        const turn = (x / 100) * Math.PI + Math.PI / 2 - time * 0.9;
        const lit = smooth((marker - x) / 36 + 0.5);
        const near = Math.exp(-(((x - marker) / 30) ** 2));
        const a = smooth(x / 40) * smooth((600 - x) / 40); // the strand runs on past the card
        const y = Math.sin(turn) * SHEET.swing;
        const z = Math.cos(turn);
        beads.push({ x, y: SHEET.mid + y, z, c: BLUE, lit, near, a });
        beads.push({ x, y: SHEET.mid - y, z: -z, c: ORCHID, lit, near, a });
        // base pairs
        if (x % 16 === 0) {
          pen.lineWidth = 1.6 + near * 1.2;
          pen.lineCap = "round";
          for (const [c, side] of [[BLUE, 1], [ORCHID, -1]] as const) {
            pen.strokeStyle = ink(c, lit, (0.32 + near * 0.4) * a);
            pen.beginPath();
            pen.moveTo(x, SHEET.mid + y * side);
            pen.lineTo(x, SHEET.mid + y * side * 0.06);
            pen.stroke();
          }
        }
      }
      beads.sort((p, q) => p.z - q.z);
      for (const b of beads) {
        const depth = (b.z + 1) / 2;
        const r = 2 + depth * 2.1 + b.near * 1.1;
        dot(b.x, b.y, r, ink(b.c, b.lit, (0.35 + depth * 0.65) * b.a));
        if (depth > 0.55) dot(b.x - r * 0.3, b.y - r * 0.35, r * 0.34, `rgba(255,255,255,${(depth - 0.4) * 0.9 * b.a})`);
      }

      // the six stages along the axis
      for (let i = 0; i < STAGES; i++) {
        const x = at(i);
        const gap = Math.abs(marker - x);
        if (gap < 12) continue;
        const read = smooth((marker - x) / 30);
        const bump = Math.exp(-((gap / 34) ** 2)) * 2;
        dot(x, SHEET.mid, 9 + bump, "#fff");
        dot(x, SHEET.mid, 5.5 + bump, ink(BLUE, read, 1));
      }

      // the sample itself, with a pulse once it arrives
      if (!still && trip === 1) {
        const beat = ((now - start - 250 - TRAVEL) % 2400) / 2400;
        pen.strokeStyle = `rgba(87,74,142,${0.45 * (1 - beat) ** 2})`;
        pen.lineWidth = 1.8;
        pen.beginPath();
        pen.arc(marker, SHEET.mid, 14 + smooth(beat) * 24, 0, Math.PI * 2);
        pen.stroke();
      }
      dot(marker, SHEET.mid, 18, "#fff");
      dot(marker, SHEET.mid, 14, "#574a8e");
      dot(marker - 4, SHEET.mid - 5, 3.6, "rgba(255,255,255,0.4)");

      if (visible && !still) raf = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const sizes = new ResizeObserver(() => {
      const wide = el.clientWidth;
      if (!wide) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(wide * dpr);
      el.height = Math.round((wide * dpr * SHEET.h) / SHEET.w);
      scale = el.width / SHEET.w;
      if (visible) wake();
    });
    sizes.observe(el);
    const views = new IntersectionObserver(
      (entries) => {
        visible = entries[entries.length - 1].isIntersecting; // newest last
        if (visible) wake();
      },
      { threshold: 0.4 },
    );
    views.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      sizes.disconnect();
      views.disconnect();
    };
  }, [stage, from, running]);

  return (
    <div aria-hidden="true" className="absolute top-[17%] right-0 left-0 px-10 lg:px-14">
      <canvas ref={canvas} className="block aspect-[620/120] w-full" />
    </div>
  );
}
