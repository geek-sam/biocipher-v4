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
  "Commercial Today": "#0F766E",
  "Enterprise Scaling": "#3D4FB8",
  "R&D & Co-Development": "#8A3A78",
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

function CardBody({ item, active }: { item: Stage; active: boolean }) {
  const accent = accents[item.category];
  return (
    <>
      <div className="flex w-full items-center justify-between gap-3 text-sm">
        <span
          className="text-3xl font-light tabular-nums"
          style={{ color: accent }}
        >
          {item.stage}
        </span>
        <span className="flex items-center gap-2 text-slate-600">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: accent }}
          />
          {item.category}
        </span>
      </div>
      <h3 className="mt-4 text-xl font-semibold leading-tight text-slate-900 lg:text-2xl">
        {item.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {item.description}
      </p>
      <ul className="mt-auto flex flex-wrap gap-2 pt-4">
        {item.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md px-2 py-1 text-xs font-medium"
            style={{
              color: accent,
              background: active ? `${accent}1F` : `${accent}0F`,
            }}
          >
            {tag}
          </li>
        ))}
      </ul>
    </>
  );
}

const cardClass =
  "flex h-full w-full flex-col items-start rounded-2xl border-2 bg-white p-5 text-left shadow-[0_12px_32px_-16px_rgba(15,40,60,0.35)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-slate-900 lg:p-6";

interface CardProps {
  item: Stage;
  index: number;
  total: number;
  progress: MotionValue<number>;
  layout: Layout | null;
  active: boolean;
  onSelect: () => void;
}

function AnimatedCard({
  item,
  index,
  total,
  progress,
  layout,
  active,
  onSelect,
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
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={active}
        className={cardClass}
        style={{ borderColor: active ? accents[item.category] : "#E2E8F0" }}
      >
        <CardBody item={item} active={active} />
      </button>
    </motion.li>
  );
}

function ScrollStack({ items }: { items: Stage[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [selected, setSelected] = useState(
    items.find((s) => s.selected)?.stage,
  );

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
      aria-label="Platform stages"
      className="relative bg-primary-soft"
      style={{
        height: layout
          ? `calc(100svh + ${layout.spread + layout.overflow}px)`
          : "300svh",
      }}
    >
      <div ref={screenRef} className="sticky top-0 h-[100svh] overflow-hidden">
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
              active={selected === item.stage}
              onSelect={() => setSelected(item.stage)}
            />
          ))}
        </motion.ul>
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

  if (!reduceMotion) return <ScrollStack items={items} />;

  // Static grid for people who have asked for reduced motion
  return (
    <section
      aria-label="Platform stages"
      className="bg-accent-light px-4 py-16 sm:px-6"
    >
      <ul className={`${GRID} mx-auto max-w-6xl`}>
        {items.map((item) => (
          <li key={item.stage} className={`${cardClass} border-slate-200`}>
            <CardBody item={item} active={item.selected} />
          </li>
        ))}
      </ul>
    </section>
  );
}
