"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

type Category =
  | "Commercial Today"
  | "Enterprise Scaling"
  | "R&D & Co-Development";

export interface Stage {
  stage: string;
  title: string;
  tags: string[];
  selected: boolean;
  category: Category;
  description: string;
}

export const stages: Stage[] = [
  {
    stage: "01",
    title: "Biological Samples",
    tags: ["ISO-aligned SOPs", "LIMS Native"],
    selected: true,
    category: "Commercial Today",
    description:
      "Standardized pre-analytical intake, chain-of-custody tracking, consent verification, and laboratory quality gating.",
  },
  {
    stage: "02",
    title: "Molecular & Genomic Data",
    tags: ["WGS & Metagenomics", "Multi-Platform"],
    selected: false,
    category: "Commercial Today",
    description:
      "Targeted molecular assays, Whole-Genome Sequencing (WGS), and shotgun metagenomics across short- and long-read platforms.",
  },
  {
    stage: "03",
    title: "Biological Intelligence",
    tags: ["Knowledge Graph", "Curated AMR Markers"],
    selected: false,
    category: "Commercial Today",
    description:
      "Automated taxonomic profiling, virulence factor annotation, AMR gene/mutation calling, and knowledge graph integration.",
  },
  {
    stage: "04",
    title: "Clinical Intelligence",
    tags: ["HL7 FHIR / ABDM", "Clinician-in-the-Loop"],
    selected: false,
    category: "Enterprise Scaling",
    description:
      "Clinician-facing decision support synthesis, antimicrobial stewardship analytics, and structured report interpretation.",
  },
  {
    stage: "05",
    title: "Population Intelligence",
    tags: ["Federated Surveillance", "Outbreak Signals"],
    selected: false,
    category: "Enterprise Scaling",
    description:
      "Genomic epidemiology, transmission cluster detection, spatiotemporal AMR trend modeling, and early-warning analytics.",
  },
  {
    stage: "06",
    title: "Therapeutic Innovation",
    tags: ["Phage-Host AI", "Target Discovery"],
    selected: false,
    category: "R&D & Co-Development",
    description:
      "Computational phage-host matching, receptor-binding protein analysis, and AI-assisted antimicrobial target prioritization.",
  },
];

const accents: Record<Category, string> = {
  "Commercial Today": "#8e609c",
  "Enterprise Scaling": "#8e609c",
  "R&D & Co-Development": "#8e609c",
};

const GRID =
  "grid w-full grid-cols-1 auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6";
const STAGGER = 0.07; // delay between cards, as a share of the spread
const EDGE = 24; // minimum space above and below the grid, in px

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

interface Layout {
  top: number; // grid position inside the pinned screen
  overflow: number; // how much taller the grid is than the screen
  spread: number; // scroll distance used by the stack-to-grid move
  offsets: { x: number; y: number }[]; // grid slot -> stack position
}

interface FlipProps {
  item: Stage;
  flipped: boolean;
  onFlip: (stage: string | null) => void;
}

const faceClass =
  "flex min-h-[12rem] flex-col rounded-2xl border-2 bg-white p-5 shadow-[0_12px_32px_-16px_rgba(15,40,60,0.35)] [grid-area:1/1] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] lg:p-6";

function FlipCard({ item, flipped, onFlip }: FlipProps) {
  const pointer = useRef("");
  const accent = accents[item.category];
  const border = item.selected ? "#E2E8F0" : "#E2E8F0";

  return (
    <button
      type="button"
      aria-pressed={flipped}
      className="block h-full w-full rounded-2xl text-left [perspective:1200px] "
      onPointerEnter={(e) => e.pointerType === "mouse" && onFlip(item.stage)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onFlip(null)}
      onPointerDown={(e) => (pointer.current = e.pointerType)}
      onClick={(e) => {
        // Mouse users flip by hovering; touch, pen and keyboard toggle
        if (e.detail === 0 || pointer.current !== "mouse") {
          onFlip(flipped ? null : item.stage);
        }
      }}
      onBlur={() => onFlip(null)}
    >
      <span
        className="grid h-full w-full transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        {/* Front */}
        <span className={faceClass} style={{ borderColor: border }}>
          <span
            className="text-3xl font-light tabular-nums"
            style={{ color: accent }}
          >
            {item.stage}
          </span>
          <span className="mt-3 text-xl font-semibold font-title leading-tight text-slate-900 lg:text-2xl">
            {item.title}
          </span>
          <span className="mt-auto flex flex-wrap gap-2 pt-4">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md px-2 py-1 text-xs font-medium"
                style={{ color: accent, background: `${accent}14` }}
              >
                {tag}
              </span>
            ))}
          </span>
        </span>

        {/* Back */}
        <span
          className={`${faceClass} justify-center text-white [transform:rotateY(180deg)]`}
          style={{ background: accent, borderColor: accent }}
        >
          <span className="text-sm text-white/80">{item.category}</span>
          <span className="mt-2 text-base leading-relaxed">
            {item.description}
          </span>
        </span>
      </span>
    </button>
  );
}

interface CardProps {
  item: Stage;
  index: number;
  total: number;
  progress: MotionValue<number>;
  layout: Layout | null;
  flipped: boolean;
  onFlip: (stage: string | null) => void;
}

function AnimatedCard({
  item,
  index,
  total,
  progress,
  layout,
  flipped,
  onFlip,
}: CardProps) {
  // 1 = fully stacked, 0 = resting in the grid
  const stacked = () => {
    const travelled =
      progress.get() * ((layout?.spread ?? 0) + (layout?.overflow ?? 0));
    const p = clamp(travelled / (layout?.spread || 1));
    const local = clamp((p - index * STAGGER) / (1 - (total - 1) * STAGGER));
    return 1 - ease(local);
  };

  const offset = layout?.offsets[index] ?? { x: 0, y: 0 };
  const x = useTransform(() => offset.x * stacked());
  const y = useTransform(() => (offset.y + index * 10) * stacked());
  const rotate = useTransform(
    () => (index === 0 ? 0 : (index % 2 ? 1 : -1) * 2.5) * stacked(),
  );
  const scale = useTransform(() => 1 - index * 0.025 * stacked());

  return (
    <motion.li
      style={{ x, y, rotate, scale, zIndex: total - index }}
      className="relative"
    >
      <FlipCard item={item} flipped={flipped} onFlip={onFlip} />
    </motion.li>
  );
}

function SectionHeader() {
  return (
    <header className="w-full max-w-3xl shrink-0 px-4 pt-8 sm:px-6 lg:pt-12">
      <h2 className="text-[clamp(24px,2.4vw,48px)] font-medium leading-[1.3] tracking-[-0.045em] text-text-primary">
        Biological-to-Therapeutic Intelligence Architecture
      </h2>
      {/* <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">
        Six connected stages that take a biological sample through genomic
        analysis and clinical and population insight to therapeutic discovery.
      </p> */}
      <p className="mt-5 text-[11px] font-medium leading-relaxed text-text-secondary md:text-[13px]">
        Six connected stages that take a biological sample through genomic
        analysis and clinical and population insight to therapeutic discovery.
      </p>
    </header>
  );
}

function ScrollStack({ items }: { items: Stage[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [flipped, setFlipped] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.0005,
  });

  useLayoutEffect(() => {
    const screen = screenRef.current;
    const grid = gridRef.current;
    if (!screen || !grid) return;

    const measure = () => {
      const height = screen.clientHeight;
      const gridHeight = grid.offsetHeight;
      const top = Math.max(EDGE, (height - gridHeight) / 2);
      const cx = grid.offsetWidth / 2;
      const cy = height / 2 - top;
      // offsetLeft/Top ignore transforms, so these are always the true grid slots
      const offsets = Array.from(
        grid.children as HTMLCollectionOf<HTMLElement>,
        (el) => ({
          x: cx - (el.offsetLeft + el.offsetWidth / 2),
          y: cy - (el.offsetTop + el.offsetHeight / 2),
        }),
      );
      setLayout({
        top,
        offsets,
        spread: height * 1.5,
        overflow: Math.max(0, gridHeight + EDGE * 2 - height),
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(screen);
    observer.observe(grid);
    return () => observer.disconnect();
  }, [items]);

  // After the cards are placed, pan the grid if it is taller than the screen
  const pan = useTransform(() => {
    const travelled =
      progress.get() * ((layout?.spread ?? 0) + (layout?.overflow ?? 0));
    return -clamp(travelled - (layout?.spread ?? 0), 0, layout?.overflow ?? 0);
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Biological-to-Therapeutic Intelligence Architecture"
      className="relative bg-background "
      style={{
        height: layout
          ? `calc(100svh + ${layout.spread + layout.overflow}px)`
          : "300svh",
      }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden mx-auto w-full max-w-[1500px]">
        {/* <SectionHeader /> */}
        {/* Cards are measured and clipped within the space below the header */}
        <div
          ref={screenRef}
          className="relative min-h-0 flex-1 overflow-hidden"
        >
          <motion.ul
            ref={gridRef}
            className={`${GRID} absolute inset-x-0 mx-auto max-w-6xl px-4 sm:px-6`}
            style={{ top: layout?.top ?? EDGE, y: pan }}
          >
            {items.map((item, i) => (
              <AnimatedCard
                key={item.stage}
                item={item}
                index={i}
                total={items.length}
                progress={progress}
                layout={layout}
                flipped={flipped === item.stage}
                onFlip={setFlipped}
              />
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

export default function PipelineStages({
  items = stages,
}: {
  items?: Stage[];
}) {
  const reduceMotion = useReducedMotion();
  const [flipped, setFlipped] = useState<string | null>(null);

  if (!reduceMotion) return <ScrollStack items={items} />;

  // Static grid for people who have asked for reduced motion
  return (
    <section
      aria-label="Biological-to-Therapeutic Intelligence Architecture"
      className="bg-background pb-16"
    >
      <SectionHeader />
      <ul className={`${GRID} mx-auto mt-10 max-w-6xl px-4 sm:px-6`}>
        {items.map((item) => (
          <li key={item.stage}>
            <FlipCard
              item={item}
              flipped={flipped === item.stage}
              onFlip={setFlipped}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
