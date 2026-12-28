import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/* Illustrative story banners, one per audience. Pure SVG, no image files.
   Order must match the `value` array. */

const INK = "#07182B";
const BLUE = "#27a5de";
const PLUM = "#ab7eb7";
const STEEL = "#5f97c8";
const VIOLET = "#8573b8";
const SKY = "#7cc4ee";
const ALERT = "#d6587a";
const CYCLE = 7; // seconds per story loop

type Frames = Record<string, (number | string)[]>;
type Play = (frames: Frames, times: number[], rest?: number) => object;

/* One shared clock keeps every element of a story in step.
   When not playing, each element holds the `rest` keyframe (default: second last). */
const makePlay =
  (playing: boolean): Play =>
  (frames, times, rest) => {
    const at = (i: number) =>
      Object.fromEntries(Object.entries(frames).map(([k, v]) => [k, v[i]]));
    const still = rest ?? times.length - 2;
    return playing
      ? {
          initial: at(0),
          animate: frames,
          transition: { duration: CYCLE, times, repeat: Infinity, ease: "easeInOut" },
        }
      : { initial: false, animate: at(still) };
  };

function Label({
  x,
  y,
  children,
  anchor = "middle",
  color = INK,
}: {
  x: number;
  y: number;
  children: string;
  anchor?: "start" | "middle" | "end";
  color?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={13} fontWeight={600} fill={color}>
      {children}
    </text>
  );
}

/* 1. Fragmented data assembles into a ward-wide antibiogram, then a cluster is flagged. */
function Hospital({ play }: { play: Play }) {
  const wards = ["ICU", "Surgery", "Medicine", "Paeds"];
  const cluster = [11, 12, 13]; // neighbouring cells in the Surgery row
  return (
    <>
      {wards.map((w, r) => (
        <motion.g key={w} {...play({ opacity: [0, 0, 1, 1, 0] }, [0, 0.25, 0.4, 0.92, 1])}>
          <Label x={84} y={35 + r * 28} anchor="end">{w}</Label>
        </motion.g>
      ))}
      {Array.from({ length: 32 }, (_, i) => {
        const col = i % 8;
        const row = Math.floor(i / 8);
        const x = 96 + col * 30;
        const y = 20 + row * 28;
        const dx = ((i * 97) % 440) - 40 - x;
        const dy = ((i * 53) % 130) + 8 - y;
        const hot = cluster.includes(i);
        const base = [BLUE, SKY, STEEL][(i * 7) % 3];
        return (
          <motion.g
            key={i}
            {...play(
              {
                x: [dx, dx, 0, 0, 0],
                y: [dy, dy, 0, 0, 0],
                rotate: [((i * 41) % 80) - 40, ((i * 41) % 80) - 40, 0, 0, 0],
                opacity: [0, 1, 1, 1, 0],
              },
              [0, 0.08, 0.36, 0.92, 1],
            )}
          >
            <motion.rect
              x={x}
              y={y}
              width={26}
              height={22}
              rx={5}
              fillOpacity={0.3 + ((i * 11) % 7) / 12}
              {...play(
                { fill: [base, base, hot ? ALERT : base, hot ? ALERT : base] },
                [0, 0.48, 0.56, 1],
              )}
            />
          </motion.g>
        );
      })}
      <motion.rect
        x={182}
        y={44}
        width={94}
        height={30}
        rx={9}
        fill="none"
        stroke={ALERT}
        strokeWidth={2}
        {...play(
          { opacity: [0, 0, 1, 0.3, 1, 1, 0], scale: [1.4, 1.4, 1, 1.08, 1, 1, 1] },
          [0, 0.52, 0.6, 0.68, 0.76, 0.92, 1],
        )}
      />
      <motion.g {...play({ opacity: [0, 0, 1, 1, 0], x: [-10, -10, 0, 0, 0] }, [0, 0.58, 0.68, 0.92, 1])}>
        <line x1={278} y1={59} x2={354} y2={59} stroke={ALERT} strokeDasharray="3 3" />
        <rect x={354} y={42} width={112} height={34} rx={17} fill="#fff" stroke={ALERT} />
        <Label x={410} y={63} color={ALERT}>HAI cluster</Label>
      </motion.g>
      <motion.g {...play({ opacity: [0, 0, 1, 1, 0] }, [0, 0.36, 0.46, 0.92, 1])}>
        <Label x={214} y={146}>Ward-wide antibiogram</Label>
      </motion.g>
    </>
  );
}

/* Phage: hexagonal head, tail and legs, drawn with its feet at (0, 0). */
function Phage({ color }: { color: string }) {
  return (
    <g stroke={color} strokeWidth={2} strokeLinecap="round" fill="none">
      <path d="M0-44 L11-38 L11-26 L0-20 L-11-26 L-11-38 Z" fill={color} fillOpacity={0.85} />
      <path d="M0-20 V-7 M-5-15 H5 M-5-11 H5 M0-7 L-11-3 L-13 3 M0-7 L11-3 L13 3 M0-7 V2" />
    </g>
  );
}

/* 2. Phages are screened against a resistant cell; the match docks and lyses it. */
function Pharma({ play }: { play: Play }) {
  const misses = [
    { x: 70, color: STEEL, to: 236, t: 0.06 },
    { x: 120, color: SKY, to: 248, t: 0.2 },
  ];
  return (
    <>
      {misses.map((m) => (
        <g key={m.x} transform={`translate(${m.x} 100)`}>
          <motion.g
            {...play(
              {
                x: [0, 0, m.to - m.x, m.to - m.x - 40, 0, 0],
                y: [0, 0, -10, 24, 0, 0],
                opacity: [1, 1, 1, 0.35, 0.35, 1],
              },
              [0, m.t, m.t + 0.16, m.t + 0.24, 0.92, 1],
              0,
            )}
          >
            <Phage color={m.color} />
          </motion.g>
        </g>
      ))}

      {/* resistant cell */}
      <motion.g {...play({ opacity: [1, 1, 0.15, 0.15, 1], scale: [1, 1, 1.12, 1.12, 1] }, [0, 0.68, 0.76, 0.92, 1], 0)}>
        <rect x={290} y={44} width={120} height={66} rx={33} fill={PLUM} fillOpacity={0.2} stroke={PLUM} strokeWidth={2.5} strokeDasharray="200 0" />
        <path d="M318 76 q10-22 22 0 t22 0 t22 0" fill="none" stroke={PLUM} strokeWidth={2} />
      </motion.g>

      {/* matching phage */}
      <g transform="translate(170 104)">
        <motion.g
          {...play(
            { x: [0, 0, 97, 97, 0], y: [0, 0, -7, -7, 0], rotate: [0, 0, -90, -90, 0], opacity: [1, 1, 1, 0, 1] },
            [0, 0.4, 0.6, 0.86, 1],
            2,
          )}
        >
          <Phage color={BLUE} />
        </motion.g>
      </g>

      {/* lysis fragments */}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <motion.circle
            key={i}
            cx={350}
            cy={77}
            r={i % 2 ? 4 : 6}
            fill={PLUM}
            {...play(
              {
                x: [0, 0, Math.cos(a) * 82, Math.cos(a) * 92, 0],
                y: [0, 0, Math.sin(a) * 52, Math.sin(a) * 58, 0],
                opacity: [0, 0, 1, 0, 0],
              },
              [0, 0.68, 0.78, 0.9, 1],
              0,
            )}
          />
        );
      })}

      <Label x={120} y={146}>Phage candidates</Label>
      <Label x={350} y={146}>MDR host</Label>
      <motion.g {...play({ opacity: [0, 0, 1, 1, 0] }, [0, 0.58, 0.64, 0.92, 1])}>
        <rect x={307} y={8} width={86} height={24} rx={12} fill={BLUE} />
        <Label x={350} y={24} color="#fff">Match</Label>
      </motion.g>
    </>
  );
}

/* 3. Sentinel sites report to a national hub inside a sovereign boundary; an alert goes out. */
function PublicHealth({ play }: { play: Play }) {
  const hub = { x: 240, y: 78 };
  const sites = [
    { x: 92, y: 46 },
    { x: 108, y: 118 },
    { x: 384, y: 40 },
    { x: 392, y: 114 },
    { x: 240, y: 24 },
  ];
  const source = 3; // the site that detects the cluster
  return (
    <>
      <motion.path
        d="M62 24 Q150 2 240 8 T420 22 Q452 70 424 132 Q330 156 232 144 T60 136 Q34 80 62 24Z"
        fill={STEEL}
        fillOpacity={0.07}
        stroke={STEEL}
        strokeWidth={2}
        strokeDasharray="6 5"
        {...play({ strokeDashoffset: [0, -110] }, [0, 1], 0)}
      />
      {sites.map((s, i) => (
        <g key={i}>
          <line x1={s.x} y1={s.y} x2={hub.x} y2={hub.y} stroke={STEEL} strokeOpacity={0.35} />
          {/* data travels in to the hub */}
          <motion.circle
            r={4}
            fill={i === source ? ALERT : BLUE}
            {...play(
              {
                cx: [s.x, s.x, hub.x, hub.x],
                cy: [s.y, s.y, hub.y, hub.y],
                opacity: [0, 1, 1, 0],
              },
              [0, 0.06 + i * 0.05, 0.28 + i * 0.05, 1],
              0,
            )}
          />
          {/* alert travels back out */}
          <motion.circle
            r={4}
            fill={ALERT}
            {...play(
              {
                cx: [hub.x, hub.x, s.x, s.x],
                cy: [hub.y, hub.y, s.y, s.y],
                opacity: [0, 1, 1, 0],
              },
              [0, 0.62, 0.78, 1],
              0,
            )}
          />
          <motion.circle
            cx={s.x}
            cy={s.y}
            r={8}
            {...play(
              { fill: [STEEL, STEEL, i === source ? ALERT : STEEL, i === source ? ALERT : STEEL] },
              [0, 0.1, 0.16, 1],
            )}
          />
        </g>
      ))}
      {[0, 1].map((r) => (
        <motion.circle
          key={r}
          cx={sites[source].x}
          cy={sites[source].y}
          fill="none"
          stroke={ALERT}
          strokeWidth={2}
          {...play(
            { r: [8, 8, 34, 34], opacity: [0, 0.9, 0, 0] },
            [0, 0.14 + r * 0.14, 0.34 + r * 0.14, 1],
            0,
          )}
        />
      ))}
      <motion.circle cx={hub.x} cy={hub.y} r={22} {...play({ fill: [INK, INK, ALERT, ALERT, INK], scale: [1, 1, 1.15, 1, 1] }, [0, 0.52, 0.6, 0.92, 1], 0)} />
      <path d="M229 86 H251 M232 83 V73 M240 83 V73 M248 83 V73 M228 72 L240 64 L252 72 Z" fill="none" stroke="#fff" strokeWidth={2} />
      <Label x={240} y={120}>National hub</Label>
      <Label x={240} y={158}>Data stays in-country</Label>
    </>
  );
}

/* 4. Many samples run through parallel pipelines and become a knowledge graph. */
function Research({ play }: { play: Play }) {
  const lanes = [42, 78, 114];
  const nodes = [
    [356, 78], [392, 40], [432, 66], [412, 112], [368, 124], [456, 108], [452, 28],
  ];
  const edges = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [3, 5], [2, 6], [2, 5]];
  return (
    <>
      {/* sequence reads */}
      {Array.from({ length: 12 }, (_, i) => {
        const y = 24 + i * 10;
        const w = Math.sin(i * 0.8) * 22;
        return (
          <g key={i}>
            <motion.line y1={y} y2={y} stroke={STEEL} strokeOpacity={0.45} {...play({ x1: [46 - w, 46 + w, 46 - w, 46 + w, 46 - w], x2: [46 + w, 46 - w, 46 + w, 46 - w, 46 + w] }, [0, 0.25, 0.5, 0.75, 1], 0)} />
            <motion.circle cy={y} r={3.5} fill={BLUE} {...play({ cx: [46 - w, 46 + w, 46 - w, 46 + w, 46 - w] }, [0, 0.25, 0.5, 0.75, 1], 0)} />
            <motion.circle cy={y} r={3.5} fill={PLUM} {...play({ cx: [46 + w, 46 - w, 46 + w, 46 - w, 46 + w] }, [0, 0.25, 0.5, 0.75, 1], 0)} />
          </g>
        );
      })}

      {/* parallel pipelines */}
      {lanes.map((y, l) => (
        <g key={y}>
          <path d={`M80 78 C100 78 100 ${y} 122 ${y} H300 C326 ${y} 330 78 356 78`} fill="none" stroke={VIOLET} strokeOpacity={0.3} strokeWidth={2} />
          {[134, 196, 258].map((x, s) => (
            <motion.rect
              key={x}
              x={x}
              y={y - 9}
              width={34}
              height={18}
              rx={5}
              stroke={VIOLET}
              {...play(
                { fill: ["#ffffff", "#ffffff", VIOLET, "#ffffff", "#ffffff"] },
                [0, 0.08 + s * 0.16 + l * 0.04, 0.16 + s * 0.16 + l * 0.04, 0.3 + s * 0.16 + l * 0.04, 1],
                0,
              )}
            />
          ))}
          <motion.circle
            r={5}
            cy={y}
            fill={BLUE}
            {...play(
              { cx: [122, 122, 300, 300], opacity: [0, 1, 1, 0] },
              [0, 0.06 + l * 0.04, 0.56 + l * 0.04, 1],
              0,
            )}
          />
        </g>
      ))}

      {/* knowledge graph grows */}
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke={VIOLET}
          strokeWidth={1.5}
          {...play({ pathLength: [0, 0, 1, 1, 0], opacity: [0, 0, 0.7, 0.7, 0] }, [0, 0.52 + i * 0.025, 0.62 + i * 0.025, 0.92, 1])}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r={i === 0 ? 11 : 7}
          fill={[VIOLET, BLUE, PLUM][i % 3]}
          {...play({ scale: [0, 0, 1, 1, 0] }, [0, 0.48 + i * 0.04, 0.58 + i * 0.04, 0.92, 1])}
        />
      ))}
      <Label x={217} y={146}>Parallel pipelines</Label>
      <Label x={410} y={146}>Knowledge graph</Label>
    </>
  );
}

/* 5. A data flywheel spins up and drives three horizons of growth. */
function Investors({ play }: { play: Play }) {
  const horizons = [
    { label: "Services", h: 38, color: SKY, t: 0.1 },
    { label: "SaaS", h: 68, color: STEEL, t: 0.3 },
    { label: "Therapeutic IP", h: 98, color: VIOLET, t: 0.5 },
  ];
  return (
    <>
      <motion.g {...play({ rotate: [0, 90, 360, 1080] }, [0, 0.25, 0.55, 1], 0)}>
        <circle cx={80} cy={76} r={44} fill="none" stroke={STEEL} strokeOpacity={0.3} strokeWidth={10} />
        <circle cx={80} cy={76} r={44} fill="none" stroke={BLUE} strokeWidth={10} strokeLinecap="round" strokeDasharray="56 36.15" />
      </motion.g>
      <Label x={80} y={80}>Data</Label>
      <Label x={80} y={146}>Flywheel</Label>

      {horizons.map((b, i) => {
        const x = 156 + i * 104;
        return (
          <g key={b.label}>
            <motion.rect
              x={x}
              width={88}
              rx={7}
              fill={b.color}
              {...play({ y: [126, 126, 126 - b.h, 126 - b.h, 126], height: [0, 0, b.h, b.h, 0] }, [0, b.t, b.t + 0.18, 0.92, 1])}
            />
            <Label x={x + 44} y={146}>{b.label}</Label>
          </g>
        );
      })}
      <motion.path
        d="M160 80 C250 74 340 50 440 14"
        fill="none"
        stroke={INK}
        strokeWidth={2.5}
        strokeLinecap="round"
        {...play({ pathLength: [0, 0, 0.1, 1, 1, 0], opacity: [0, 0, 1, 1, 1, 0] }, [0, 0.12, 0.18, 0.72, 0.92, 1])}
      />
      <motion.path d="M428 12 L444 12 L437 26" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...play({ opacity: [0, 0, 1, 1, 0] }, [0, 0.68, 0.74, 0.92, 1])} />
    </>
  );
}

const scenes = [Hospital, Pharma, PublicHealth, Research, Investors];

export default function ValueBanner({ kind }: { kind: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.3 });
  const playing = inView && !reduce; // off-screen banners do no work
  const Scene = scenes[kind % scenes.length];

  return (
    <svg
      ref={ref}
      viewBox="0 0 480 164"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
      className="h-44 w-full bg-paper"
    >
      <Scene key={playing ? "play" : "still"} play={makePlay(playing)} />
    </svg>
  );
}
