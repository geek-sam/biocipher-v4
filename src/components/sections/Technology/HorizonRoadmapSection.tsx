import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
    accentSoft: "bg-success-soft border-[#6ba985]/30",
    accentDot: "bg-[#6ba985]",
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
    accentDot: "bg-sky",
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
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const milestoneVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const HorizonRoadmapSection: React.FC = () => {
  const [activeId, setActiveId] = useState("h2");
  const activeIndex = horizons.findIndex((h) => h.id === activeId);
  const resolvedIndex = activeIndex >= 0 ? activeIndex : 1;
  const activeHorizon = horizons[resolvedIndex];

  return (
    <section
      aria-label="20-year technology horizon roadmap"
      className="sheet sheet-flip under-sheet bg-[#f4f1fa] text-ink"
    >
      <div className="shell pt-20 md:pt-28">
        {/* Section Header directly on sheet for clean hierarchy */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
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

          <div className="shrink-0">
            <p className="text-xs font-semibold tracking-[0.12em] text-ink-2 tabular-nums uppercase">
              Horizon {activeHorizon.index} / 0{horizons.length}
            </p>
            <div className="mt-2 flex gap-1.5">
              {horizons.map((h, i) => (
                <span
                  key={h.id}
                  className={`h-1.5 w-8 rounded-full transition-colors duration-300 ${
                    i <= resolvedIndex ? h.accentBar : "bg-line"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Timeline Stepper */}
        <div
          role="tablist"
          aria-label="Technology horizons"
          className="process-mobile-carousel mt-10 flex gap-2.5 overflow-x-auto pb-2 md:mt-14 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:pb-0"
        >
          {horizons.map((horizon, i) => {
            const isSelected = horizon.id === activeId;
            const isPassed = i < resolvedIndex;

            return (
              <button
                key={horizon.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(horizon.id)}
                className={`group relative flex min-w-[190px] shrink-0 cursor-pointer flex-col items-start rounded-[20px_6px] border p-4 text-left transition-all duration-300 lg:min-w-0 lg:p-5 ${
                  isSelected
                    ? "border-primary/40 bg-paper shadow-[0_18px_42px_-24px_rgb(87_74_142/0.4)]"
                    : "border-line/70 bg-paper/55 hover:border-steel hover:bg-paper"
                }`}
              >
                {/* Active top accent bar */}
                {isSelected && (
                  <motion.span
                    layoutId="tech-horizon-bar"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className={`absolute inset-x-4 top-0 h-1 rounded-b-full ${horizon.accentBar}`}
                  />
                )}

                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.1em] tabular-nums uppercase ${
                      isSelected ? horizon.accentText : "text-ink-2"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full transition-transform ${
                        isSelected
                          ? `${horizon.accentDot} scale-125`
                          : isPassed
                            ? "bg-primary/50"
                            : "bg-line"
                      }`}
                    />
                    H{horizon.index}
                  </span>

                  <span className="text-[11px] font-medium text-ink-2 tabular-nums">
                    {horizon.timeframe}
                  </span>
                </div>

                <p
                  className={`title mt-3 text-[15px] transition-colors sm:text-base ${
                    isSelected
                      ? "text-ink"
                      : "text-ink-2 group-hover:text-ink"
                  }`}
                >
                  {horizon.shortLabel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Single Focal Horizon Card (no nested box-soup) */}
        <div className="mt-5 md:mt-6">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeHorizon.id}
              role="tabpanel"
              aria-label={activeHorizon.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="petal-card relative overflow-hidden border border-line/80 bg-paper p-7 shadow-[0_28px_70px_-40px_rgb(87_74_142/0.25)] sm:p-10 lg:p-12"
            >
              {/* Soft left/top accent line */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1.5 ${activeHorizon.accentBar}`}
              />

              {/* Header Row */}
              <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-[56ch]">
                  <p
                    className={`text-xs font-semibold tracking-[0.15em] uppercase ${activeHorizon.accentText}`}
                  >
                    {activeHorizon.eyebrow}
                  </p>

                  <h3 className="title mt-3 text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.12] text-ink">
                    {activeHorizon.title}
                  </h3>

                  <p className="mt-3.5 text-base leading-relaxed text-ink-2">
                    {activeHorizon.summary}
                  </p>
                </div>

                <div className="flex items-center gap-4 lg:flex-col lg:items-end lg:gap-2">
                  <span
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold tabular-nums ${activeHorizon.accentSoft} ${activeHorizon.accentText}`}
                  >
                    {activeHorizon.timeframe}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-title text-[clamp(3rem,5.5vw,4.75rem)] leading-none font-semibold tracking-[-0.06em] text-ink/[0.06] tabular-nums select-none"
                  >
                    {activeHorizon.index}
                  </span>
                </div>
              </div>

              {/* Clean Hairline-Separated Numbered Milestones */}
              <motion.ul
                variants={listVariants}
                initial="hidden"
                animate="visible"
                className="mt-8 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2"
              >
                {activeHorizon.milestones.map((milestone, i) => (
                  <motion.li
                    key={milestone}
                    variants={milestoneVariants}
                    className="flex items-start gap-4 border-b border-line/70 pb-5 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0"
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px_3px] text-xs font-bold tabular-nums ${activeHorizon.accentSoft} ${activeHorizon.accentText}`}
                    >
                      0{i + 1}
                    </span>
                    <p className="text-[15px] leading-relaxed text-ink">
                      {milestone}
                    </p>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default HorizonRoadmapSection;
