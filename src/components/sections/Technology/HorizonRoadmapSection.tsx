import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Scan } from "../../common/Reveal";

interface Horizon {
  id: string;
  index: string;
  shortLabel: string;
  timeframe: string;
  eyebrow: string;
  title: string;
  summary: string;
  accentBar: string;
  accentText: string;
  accentSoft: string;
  accentDot: string;
  accentRing: string;
  milestones: string[];
}

const horizons: Horizon[] = [
  {
    id: "h1",
    index: "01",
    shortLabel: "Foundation",
    timeframe: "0–2 Years",
    eyebrow: "Immediate Foundation & Commercialization",
    title: "Production Genomics & AMR Analytics",
    summary:
      "Commercializing hardware-agnostic sequencing workflows and structured resistance intelligence.",
    accentBar: "bg-[#6ba985]",
    accentText: "text-[#2c6b48]",
    accentSoft: "bg-success-soft border-[#6ba985]/35",
    accentDot: "bg-[#6ba985]",
    accentRing: "ring-[#6ba985]/30",
    milestones: [
      "Standardized short- and long-read WGS and metagenomics ingestion pipelines",
      "Curated AMR gene, mutation, and virulence factor annotation workflows",
      "Hospital-ready antibiogram reporting and stewardship baseline dashboards",
      "ISO-aligned sample intake with bi-directional LIMS API connectivity",
    ],
  },
  {
    id: "h2",
    index: "02",
    shortLabel: "Enterprise AI",
    timeframe: "3–5 Years",
    eyebrow: "Recurring SaaS Scaling & Network Effects",
    title: "Enterprise AI & Federated Surveillance",
    summary:
      "Scaling predictive resistance intelligence and privacy-preserving surveillance across hospital networks.",
    accentBar: "bg-azure",
    accentText: "text-azure",
    accentSoft: "bg-accent-soft border-azure/25",
    accentDot: "bg-azure",
    accentRing: "ring-sky/45",
    milestones: [
      "Validated ML models for genotype-to-phenotype AMR prediction",
      "Federated learning across multi-hospital networks without raw data movement",
      "Real-time long-read sequencing analytics for rapid outbreak clustering",
      "Enterprise Biological Data APIs for pharma and diagnostic partners",
    ],
  },
  {
    id: "h3",
    index: "03",
    shortLabel: "Bio-AI & Phage",
    timeframe: "5–10 Years",
    eyebrow: "Biological AI & Therapeutic Discovery",
    title: "Microbial Foundation Models & Phage AI",
    summary:
      "Translating longitudinal multi-omics datasets into next-generation computational therapeutic discovery.",
    accentBar: "bg-primary",
    accentText: "text-primary-dark",
    accentSoft: "bg-primary-soft border-primary/25",
    accentDot: "bg-primary",
    accentRing: "ring-primary-light/60",
    milestones: [
      "Domain-specific microbial foundation models trained on longitudinal datasets",
      "Computational bacteriophage-host matching and receptor-binding prediction",
      "In-silico antimicrobial target prioritization for co-development partners",
      "Cross-border genomic epidemiology intelligence across global health networks",
    ],
  },
  {
    id: "h4",
    index: "04",
    shortLabel: "Global Defense",
    timeframe: "10–20 Years",
    eyebrow: "Autonomous Bio-Intelligence Infrastructure",
    title: "Global Adaptive Pathogen Defense",
    summary:
      "Operating resilient, sovereign pathogen-intelligence nodes built for multi-decade scientific longevity.",
    accentBar: "bg-warning",
    accentText: "text-[#8a5d17]",
    accentSoft: "bg-warning-soft border-warning/40",
    accentDot: "bg-warning",
    accentRing: "ring-warning/35",
    milestones: [
      "Continuous global early-warning infrastructure for emerging resistance lineages",
      "Adaptive pathogen-aware therapeutic design pipelines with regulated partners",
      "Interoperable sovereign health-intelligence nodes across partner nations",
      "Open-standards biological graph built for multi-decade scientific longevity",
    ],
  },
];

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const milestoneVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const HorizonRoadmapSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 72%", "end 58%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Track which horizon is currently active based on scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      horizons.length - 1,
      Math.max(0, Math.floor(latest * horizons.length + 0.12)),
    );
    setActiveIndex(idx);
  });

  const jumpToHorizon = (index: number) => {
    itemRefs.current[index]?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <section
      aria-label="20-year technology horizon roadmap"
      className="sheet sheet-flip under-sheet bg-[#f4f1fa] text-ink"
    >
      <div className="shell pt-20 md:pt-28">
        {/* Section Header + Quick Jump Strip */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase">
              Long-Term Technology Strategy
            </p>
            <Scan
              as="h2"
              className="display mt-2.5 max-w-[15em] !text-[clamp(1.85rem,3.4vw,3.15rem)] text-ink"
            >
              20-Year Technology Horizon Roadmap
            </Scan>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {horizons.map((h, i) => {
              const isReached = i <= activeIndex;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => jumpToHorizon(i)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold tabular-nums transition-all duration-300 ${
                    i === activeIndex
                      ? `${h.accentSoft} ${h.accentText} shadow-xs`
                      : isReached
                        ? "border-primary/25 bg-paper text-ink"
                        : "border-line bg-paper/60 text-ink-2 hover:bg-paper"
                  }`}
                >
                  H{h.index} · {h.timeframe}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scroll-Interactive Vertical Timeline */}
        <div ref={timelineRef} className="relative mt-14 md:mt-20">
          {/* Background track rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-[3px] rounded-full bg-line/90 lg:left-1/2 lg:-translate-x-1/2"
          />

          {/* Scroll-drawn gradient progress spine */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: reduceMotion ? 1 : smoothProgress,
              background:
                "linear-gradient(180deg, #6ba985 0%, #1677b3 35%, #9d69ad 70%, #d9a653 100%)",
            }}
            className="absolute top-2 bottom-2 left-5 w-[3px] origin-top rounded-full will-change-transform lg:left-1/2 lg:-translate-x-1/2"
          />

          {/* Horizon Milestones */}
          <div className="space-y-12 md:space-y-16 lg:space-y-20">
            {horizons.map((horizon, i) => {
              const isRight = i % 2 === 1;
              const isActive = i === activeIndex;
              const isPassed = i <= activeIndex;

              return (
                <div
                  key={horizon.id}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  className="relative grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-14"
                >
                  {/* Center / Left Timeline Node */}
                  <button
                    type="button"
                    onClick={() => jumpToHorizon(i)}
                    aria-label={`Jump to Horizon ${horizon.index}: ${horizon.title}`}
                    className={`absolute top-7 left-5 z-10 flex h-8 w-8 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-paper transition-all duration-500 lg:top-10 lg:left-1/2 ${
                      isPassed
                        ? `${horizon.accentDot} ring-8 ${horizon.accentRing}`
                        : "bg-line ring-0"
                    } ${isActive ? "scale-110" : "scale-95"}`}
                  >
                    <span className="text-[10px] font-bold text-white tabular-nums">
                      {horizon.index}
                    </span>
                  </button>

                  {/* Opposite-side Timeframe Anchor (Desktop only) */}
                  <div
                    className={`hidden pt-9 lg:flex ${
                      isRight
                        ? "lg:order-1 lg:justify-end lg:pr-4 lg:text-right"
                        : "lg:order-2 lg:justify-start lg:pl-4 lg:text-left"
                    }`}
                  >
                    <motion.div
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, x: isRight ? -20 : 20 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span
                        className={`inline-flex rounded-full border px-4 py-1.5 text-xs font-semibold tabular-nums ${horizon.accentSoft} ${horizon.accentText}`}
                      >
                        {horizon.timeframe}
                      </span>
                      <p className="mt-3 font-title text-2xl font-medium text-ink/75">
                        {horizon.shortLabel}
                      </p>
                      <p
                        aria-hidden="true"
                        className="mt-1 font-title text-[clamp(3.2rem,5vw,4.5rem)] leading-none font-semibold tracking-[-0.06em] text-ink/[0.06] tabular-nums select-none"
                      >
                        H{horizon.index}
                      </p>
                    </motion.div>
                  </div>

                  {/* Horizon Content Card */}
                  <motion.article
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, x: isRight ? 28 : -28, y: 12 }
                    }
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative ml-12 overflow-hidden border bg-paper p-6 transition-[border-color,box-shadow] duration-500 sm:p-8 lg:ml-0 lg:p-9 ${
                      isRight
                        ? "petal-card-flip lg:order-2"
                        : "petal-card lg:order-1"
                    } ${
                      isActive
                        ? "border-primary/45 shadow-[0_28px_70px_-36px_rgb(87_74_142/0.35)]"
                        : "border-line/80 shadow-[0_18px_46px_-34px_rgb(87_74_142/0.2)]"
                    }`}
                  >
                    {/* Top accent bar */}
                    {/* <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-1.5 ${horizon.accentBar}`}
                    /> */}

                    {/* Mobile / Tablet timeframe badge */}
                    <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
                      <span
                        className={`rounded-full border px-3 py-1 text-[11px] font-semibold tabular-nums ${horizon.accentSoft} ${horizon.accentText}`}
                      >
                        {horizon.timeframe}
                      </span>
                      <span className="text-xs font-semibold text-ink-2">
                        {horizon.shortLabel}
                      </span>
                    </div>

                    <p
                      className={`text-[11px] font-semibold tracking-[0.14em] uppercase ${horizon.accentText}`}
                    >
                      {horizon.eyebrow}
                    </p>

                    <h3 className="title mt-2.5 text-[clamp(1.35rem,2.3vw,1.85rem)] leading-[1.2] text-ink">
                      {horizon.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-[15px]">
                      {horizon.summary}
                    </p>

                    {/* Staggered Numbered Milestones */}
                    <motion.ul
                      variants={listVariants}
                      initial={reduceMotion ? false : "hidden"}
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.25 }}
                      className="mt-6 space-y-3 border-t border-line/70 pt-5"
                    >
                      {horizon.milestones.map((milestone, mIdx) => (
                        <motion.li
                          key={milestone}
                          variants={milestoneVariants}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                        >
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[8px_2px] text-[10px] font-bold tabular-nums ${horizon.accentSoft} ${horizon.accentText}`}
                          >
                            0{mIdx + 1}
                          </span>
                          <span>{milestone}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HorizonRoadmapSection;
