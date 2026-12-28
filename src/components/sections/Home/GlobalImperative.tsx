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

export interface Imperative {
  value: string;
  color: string;
  title: string;
  description: string;
  image: string; // banner shown on the back
  imageAlt: string;
}

export const imperatives: Imperative[] = [
  {
    value: "1.27M",
    color: "#211a42",
    title: "Annual Deaths Directly Attributable to Bacterial AMR",
    description:
      "Global Research on Antimicrobial Resistance (GRAM) documented 1.27 million deaths directly attributable to bacterial AMR in 2019, with 4.95 million associated deaths worldwide.",
    image: "/images/bg-1.gif",
    imageAlt: "Drug-resistant bacteria",
  },
  {
    value: "48–72h",
    color: "#1677b3",
    title: "Conventional Lab-to-Clinic Intelligence Lag",
    description:
      "Fragmented laboratory systems and slow phenotypic workflows force prolonged broad-spectrum empirical therapy, accelerating resistance selection in critical care.",
    image: "/images/bg-2.gif",
    imageAlt: "Clinical microbiology laboratory",
  },
  {
    value: "Siloed Data",
    color: "#574a8e",
    title: "Disconnected Genomics, Clinical & Therapeutic Pipelines",
    description:
      "Genomic sequencing, hospital stewardship, regional surveillance, and antimicrobial R&D operate in isolated silos—preventing compounding biological intelligence.",
    image: "/images/bg-3.gif",
    imageAlt: "Disconnected data systems",
  },
];

const GRID =
  "shell grid grid-cols-1 auto-rows-fr gap-4 md:grid-cols-3 lg:gap-6";
const FACE =
  "relative flex min-h-[20rem] flex-col overflow-hidden petal shadow-[0_30px_60px_-34px_rgb(192_132_252/0.45)] [grid-area:1/1] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] md:min-h-[min(30rem,56svh)]";
const LABEL = "Why Infectious Disease Intelligence Matters Now";
const EDGE = 24; // space above and below the cards, in px
const STAGGER = 0.12; // delay between cards, as a share of the spread

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

interface Layout {
  top: number;
  gridHeight: number;
  spread: number; // scroll distance for stack to grid
  overflow: number; // extra pan when the grid is taller than its space
  hold: number; // pause on the finished grid
  offsets: { x: number; y: number }[];
}

const distance = (l: Layout | null) => (l ? l.spread + l.overflow + l.hold : 0);

function Header() {
  return (
    <header className="shell flex shrink-0 flex-col gap-4 pt-20 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <div>
        <p className="text-base font-medium text-azure">
          The Global Imperative
        </p>
        <h2 className="display mt-3 max-w-[17em] !text-[clamp(1.75rem,3.7vw,3.75rem)] text-ink">
          {LABEL}
        </h2>
      </div>
      <p className="shrink-0 pb-2 text-left text-sm leading-relaxed text-ink-2 lg:text-right">
        Sources: WHO &amp; The Lancet <br />
        GRAM Study (Murray et al., 2022)
      </p>
    </header>
  );
}

/** Dew-drop field shown on the back while no banner image is available. */
function Specimen() {
  return (
    <svg
      viewBox="0 0 300 400"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    >
      {Array.from({ length: 54 }, (_, i) => {
        const angle = i * 2.39996;
        const r = 15 * Math.sqrt(i);
        return (
          <circle
            key={i}
            cx={170 + Math.cos(angle) * r * 1.7}
            cy={190 + Math.sin(angle) * r * 1.7}
            r={4 + ((i * 7) % 9)}
            fill={i % 4 ? "#95d4f6" : "#cda3d8"}
            opacity={0.16 + ((i * 5) % 8) / 11}
          />
        );
      })}
    </svg>
  );
}

function FlipCard({
  item,
  flipped,
  onFlip,
}: {
  item: Imperative;
  flipped: boolean;
  onFlip: (value: string | null) => void;
}) {
  const pointer = useRef("");
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={flipped}
      className="petal block h-full w-full cursor-pointer text-left [perspective:1400px] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-azure"
      onPointerEnter={(e) => e.pointerType === "mouse" && onFlip(item.value)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onFlip(null)}
      onPointerDown={(e) => (pointer.current = e.pointerType)}
      onClick={(e) => {
        // Mouse users flip by hovering; touch, pen and keyboard toggle
        if (e.detail === 0 || pointer.current !== "mouse")
          onFlip(flipped ? null : item.value);
      }}
      onBlur={() => onFlip(null)}
    >
      <span
        className="grid h-full w-full transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
      >
        <span className={`${FACE} bg-mist p-7 pl-9 lg:p-10`}>
          <span
            className="pt-4 font-title text-[clamp(2.75rem,4.8vw,4.8rem)] leading-[0.95] font-medium tracking-[-0.025em] "
            style={{ color: item.color }}
          >
            {item.value}
          </span>
          <span className="title mt-auto pt-8 text-xl text-ink">
            {item.title}
          </span>
          <span className="mt-3 text-[15px] leading-relaxed text-ink-2">
            {item.description}
          </span>
        </span>

        {/* Back: the gradient shows until a banner image is available */}
        <span
          className={`${FACE} [transform:rotateY(180deg)]`}
          style={{
            background: `linear-gradient(150deg, ${item.color}, #211a42 85%)`,
          }}
        >
          <Specimen />
          {!failed && (
            // Replace image with video
            <img
              src={item.image}
              alt={item.imageAlt}
              onError={() => setFailed(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </span>
      </span>
    </button>
  );
}

function Card({
  item,
  index,
  total,
  progress,
  layout,
  flipped,
  onFlip,
}: {
  item: Imperative;
  index: number;
  total: number;
  progress: MotionValue<number>;
  layout: Layout | null;
  flipped: boolean;
  onFlip: (value: string | null) => void;
}) {
  // 1 = stacked in the centre, 0 = in its grid slot
  const stacked = () => {
    const travelled = progress.get() * distance(layout);
    const p = clamp(travelled / (layout?.spread || 1));
    const local = clamp((p - index * STAGGER) / (1 - (total - 1) * STAGGER));
    return 1 - ease(local);
  };
  const offset = layout?.offsets[index] ?? { x: 0, y: 0 };
  const x = useTransform(() => offset.x * stacked());
  const y = useTransform(() => (offset.y + index * 12) * stacked());
  const rotate = useTransform(() => [0, 3, -3][index % 3] * stacked());
  const scale = useTransform(() => 1 - index * 0.03 * stacked());

  return (
    <motion.li
      style={{ x, y, rotate, scale, zIndex: total - index }}
      className="relative"
    >
      <FlipCard item={item} flipped={flipped} onFlip={onFlip} />
    </motion.li>
  );
}

function ScrollStack({ items }: { items: Imperative[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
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
    const pin = pinRef.current;
    const stage = stageRef.current;
    const grid = gridRef.current;
    if (!pin || !stage || !grid) return;

    const measure = () => {
      const height = stage.clientHeight;
      const gridHeight = grid.offsetHeight;
      const top = Math.max(EDGE, (height - gridHeight) / 2);
      const cx = grid.offsetWidth / 2;
      const cy = height / 2 - top;
      // offsetLeft/Top ignore transforms, so these are the true grid slots
      const offsets = Array.from(
        grid.children as HTMLCollectionOf<HTMLElement>,
        (el) => ({
          x: cx - (el.offsetLeft + el.offsetWidth / 2),
          y: cy - (el.offsetTop + el.offsetHeight / 2),
        }),
      );
      setLayout({
        top,
        gridHeight,
        offsets,
        spread: pin.clientHeight * 1.2,
        overflow: Math.max(0, gridHeight + EDGE * 2 - height),
        hold: pin.clientHeight * 0.3,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    [pin, stage, grid].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const pan = useTransform(() => {
    const travelled = progress.get() * distance(layout);
    return -clamp(travelled - (layout?.spread ?? 0), 0, layout?.overflow ?? 0);
  });

  return (
    <section
      ref={sectionRef}
      aria-label={LABEL}
      className="relative bg-none"
      style={{
        height: layout ? `calc(100svh + ${distance(layout)}px)` : "260svh",
      }}
    >
      {/* Header and cards are centred together while pinned */}
      <div
        ref={pinRef}
        className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-visible"
      >
        <Header />
        <div
          ref={stageRef}
          className="relative mt-8 min-h-0 max-md:[clip-path:inset(0_-40px_-100vh)]"
          style={{
            flex: "0 1 auto",
            height: layout ? layout.gridHeight + EDGE * 2 : "100%",
          }}
        >
          <motion.ul
            ref={gridRef}
            className={`${GRID} absolute inset-x-0`}
            style={{ top: layout?.top ?? EDGE, y: pan }}
          >
            {items.map((item, i) => (
              <Card
                key={item.value}
                item={item}
                index={i}
                total={items.length}
                progress={progress}
                layout={layout}
                flipped={flipped === item.value}
                onFlip={setFlipped}
              />
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

export default function GlobalImperative({
  items = imperatives,
}: {
  items?: Imperative[];
}) {
  const reduceMotion = useReducedMotion();
  const [flipped, setFlipped] = useState<string | null>(null);

  if (!reduceMotion) return <ScrollStack items={items} />;

  return (
    <section aria-label={LABEL} className="py-16">
      <Header />
      <ul className={`${GRID} mt-8`}>
        {items.map((item) => (
          <li key={item.value}>
            <FlipCard
              item={item}
              flipped={flipped === item.value}
              onFlip={setFlipped}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
