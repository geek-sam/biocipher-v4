import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  FlaskConical,
  Globe2,
  Hospital,
  Landmark,
  Microscope,
  Network,
  ShieldCheck,
} from "lucide-react";
import { Scan } from "../../common/Reveal";

const bentoContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const bentoItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/** Animated 3-node multi-site network graphic for Healthcare Networks */
const NetworkClusterVisual: React.FC = () => (
  <div
    aria-hidden="true"
    className="relative flex h-32 items-center justify-center rounded-[18px_5px] bg-mist/70"
  >
    <svg viewBox="0 0 220 110" className="h-full w-full max-w-[210px]">
      <line
        x1="54"
        y1="68"
        x2="110"
        y2="34"
        stroke="#7aaad3"
        strokeWidth="1.8"
        strokeDasharray="4 4"
      />
      <line
        x1="110"
        y1="34"
        x2="166"
        y2="68"
        stroke="#7aaad3"
        strokeWidth="1.8"
        strokeDasharray="4 4"
      />
      <line
        x1="54"
        y1="68"
        x2="166"
        y2="68"
        stroke="#c5a6ce"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Pulse halo around central hub */}
      <motion.circle
        cx="110"
        cy="34"
        r="18"
        fill="#95d4f6"
        initial={{ scale: 0.85, opacity: 0.45 }}
        animate={{ scale: [0.85, 1.38, 0.85], opacity: [0.45, 0.08, 0.45] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 34px" }}
      />

      {/* Center hub */}
      <circle cx="110" cy="34" r="11" fill="#1677b3" />
      <circle cx="110" cy="34" r="4" fill="#ffffff" />

      {/* Left node */}
      <circle cx="54" cy="68" r="9" fill="#9d69ad" />
      <circle cx="54" cy="68" r="3" fill="#ffffff" />

      {/* Right node */}
      <circle cx="166" cy="68" r="9" fill="#6ba985" />
      <circle cx="166" cy="68" r="3" fill="#ffffff" />
    </svg>
  </div>
);

/** Concentric target graphic for Pharmaceutical Companies */
const TargetRadarVisual: React.FC = () => (
  <div
    aria-hidden="true"
    className="relative mx-auto flex h-36 w-36 items-center justify-center"
  >
    {[132, 102, 72, 44].map((size, i) => (
      <motion.span
        key={size}
        className="absolute rounded-full border border-primary/25"
        style={{ width: size, height: size }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.45, 0.85, 0.45] }}
        transition={{
          duration: 3.2,
          delay: i * 0.25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    ))}
    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-azure text-white shadow-[0_12px_28px_-10px_rgb(87_74_142/0.55)] transition-transform duration-500 group-hover:scale-110">
      <FlaskConical size={20} strokeWidth={2} />
    </span>
  </div>
);

/** Fanned deck of 3 layered capability cards for Biotechnology Companies */
const BiotechCardDeck: React.FC = () => {
  const deck = [
    {
      label: "Phage AI",
      sub: "Host Match",
      cls: "bg-gradient-to-br from-[#27a5de] to-[#1677b3] text-white -rotate-6 -translate-x-8 translate-y-2 group-hover:-rotate-12 group-hover:-translate-x-12",
    },
    {
      label: "Targets",
      sub: "Discovery",
      cls: "bg-gradient-to-br from-primary to-amethyst text-white rotate-0 z-10 -translate-y-1 group-hover:-translate-y-3",
    },
    {
      label: "Co-Dev",
      sub: "R&D IP",
      cls: "bg-gradient-to-br from-[#f6f3fc] to-[#e4dcf5] text-ink border border-line rotate-6 translate-x-8 translate-y-2 group-hover:rotate-12 group-hover:translate-x-12",
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-32 w-48 shrink-0 items-center justify-center sm:h-36 sm:w-52"
    >
      {deck.map((card) => (
        <div
          key={card.label}
          className={`absolute flex h-28 w-20 flex-col justify-between rounded-[14px_4px] p-3 shadow-[0_16px_32px_-16px_rgb(33_26_66/0.35)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-32 sm:w-22 ${card.cls}`}
        >
          <span className="h-1.5 w-6 rounded-full bg-current opacity-40" />
          <div>
            <p className="font-title text-xs leading-tight font-semibold">
              {card.label}
            </p>
            <p className="mt-0.5 text-[10px] opacity-75">{card.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

const PartnerLink: React.FC<{ light?: boolean }> = ({ light = false }) => (
  <a
    href="/contact"
    className={`inline-flex items-center gap-2 text-xs font-semibold transition-colors sm:text-[13px] ${
      light
        ? "text-white hover:text-sky"
        : "text-azure hover:text-primary-dark"
    }`}
  >
    <span>Partner With Us</span>
    <ArrowRight
      size={14}
      className="transition-transform duration-300 group-hover:translate-x-1"
    />
  </a>
);

const PartnerSectorsSection: React.FC = () => {
  return (
    <section
      id="partner-sectors"
      aria-label="Ecosystem coverage bento grid"
      className="sheet under-sheet bg-mist text-ink"
    >
      <div className="shell pt-20 md:pt-28">
        <div className="mb-10 flex flex-col gap-3 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase">
              Ecosystem Coverage
            </p>
            <Scan
              as="h2"
              className="display mt-2.5 max-w-[16em] !text-[clamp(1.85rem,3.5vw,3.25rem)] text-ink"
            >
              Built for Every Stakeholder Fighting Infectious Disease
            </Scan>
          </div>
          <p className="text-sm text-ink-2">
            Eight interconnected sectors, one modular intelligence backbone.
          </p>
        </div>

        <motion.div
          variants={bentoContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          {/* ─── ROW 1 LEFT: Hospitals + Vertical Edge Strip (6 cols) ─── */}
          <motion.article
            variants={bentoItem}
            className="petal-card group flex flex-col overflow-hidden border border-line/80 bg-paper shadow-[0_22px_54px_-36px_rgb(87_74_142/0.25)] transition-shadow duration-300 hover:shadow-[0_30px_64px_-32px_rgb(87_74_142/0.34)] sm:flex-row lg:col-span-6"
          >
            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-[14px_4px] bg-accent-soft text-azure">
                  <Hospital size={21} strokeWidth={1.9} />
                </span>

                <h3 className="title mt-5 text-[clamp(1.5rem,2.4vw,2rem)] text-ink">
                  Hospitals
                </h3>
                <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-ink-2 sm:text-[15px]">
                  Ward-level AMR intelligence, HAI cluster detection, and
                  antimicrobial stewardship support—right inside existing
                  clinical workflows.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line/70 pt-5">
                <div className="flex items-center gap-3.5">
                  <img
                    src="/images/clinical-rnd.png"
                    alt="Clinical hospital collaboration"
                    className="h-12 w-12 rounded-[14px_4px] object-cover shadow-xs"
                  />
                  <div>
                    <p className="text-xs font-semibold text-ink">
                      Clinical Care Anchor
                    </p>
                    <p className="text-[11px] text-ink-2">
                      HL7 FHIR R4 • ABDM Ready
                    </p>
                  </div>
                </div>
                <PartnerLink />
              </div>
            </div>

            {/* Signature vertical rotated strip inspired by reference */}
            <div
              aria-hidden="true"
              className="hidden w-14 shrink-0 flex-col items-center justify-between border-l border-line/70 bg-mist/60 py-7 sm:flex"
            >
              <span className="text-[11px] font-medium tracking-[0.14em] text-ink-2 uppercase [writing-mode:vertical-rl] rotate-180">
                Ecosystem
              </span>
              <span className="font-title text-xs font-bold tracking-[0.18em] text-primary-dark uppercase [writing-mode:vertical-rl] rotate-180">
                BioCipher
              </span>
            </div>
          </motion.article>

          {/* ─── ROW 1 CENTER: Diagnostic Laboratories Highlight Tile (3 cols) ─── */}
          <motion.article
            variants={bentoItem}
            className="petal-card-flip group relative flex flex-col justify-between overflow-hidden border border-primary/20 bg-gradient-to-br from-[#ede7fa] via-[#f4f1fb] to-[#ddf0fc] p-7 shadow-[0_22px_54px_-36px_rgb(87_74_142/0.25)] transition-transform duration-300 hover:-translate-y-0.5 lg:col-span-3"
          >
            {/* Subtle dot-grid texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(#574a8e_1px,transparent_1px)] [background-size:18px_18px] opacity-[0.07]"
            />

            <div className="relative flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-[0.14em] text-primary-dark uppercase">
                BioCipher Labs
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-[11px_3px] bg-paper/85 text-[#2c6b48] shadow-xs">
                <Microscope size={17} strokeWidth={2} />
              </span>
            </div>

            <div className="relative my-6 text-center">
              <p className="font-title text-[clamp(3rem,4.6vw,4.1rem)] leading-none font-semibold tracking-[-0.05em] text-primary-dark tabular-nums">
                08
              </p>
              <p className="mt-1.5 text-xs font-semibold tracking-[0.12em] text-ink-2 uppercase">
                Partner Sectors
              </p>
            </div>

            <div className="relative border-t border-primary/15 pt-4">
              <h3 className="title text-lg text-ink">
                Diagnostic Laboratories
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-2">
                Scalable bioinformatics, WGS/metagenomics pipelines, and
                structured genomic reporting.
              </p>
              <div className="mt-4">
                <PartnerLink />
              </div>
            </div>
          </motion.article>

          {/* ─── ROW 1 RIGHT: Healthcare Networks (3 cols) ─── */}
          <motion.article
            variants={bentoItem}
            className="petal-card group flex flex-col justify-between border border-line/80 bg-paper p-7 shadow-[0_22px_54px_-36px_rgb(87_74_142/0.25)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-steel lg:col-span-3"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-[11px_3px] bg-primary-soft text-primary-dark">
                  <Network size={17} strokeWidth={2} />
                </span>
                <span className="text-[11px] font-semibold tracking-[0.12em] text-azure uppercase">
                  Multi-Site
                </span>
              </div>

              <h3 className="title mt-4 text-xl leading-tight text-ink">
                Healthcare{" "}
                <span className="text-azure">Networks.</span>
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-ink-2">
                Multi-site harmonized microbiology analytics and centralized
                infection control benchmarking.
              </p>
            </div>

            <div className="mt-5 space-y-4">
              <NetworkClusterVisual />
              <PartnerLink />
            </div>
          </motion.article>

          {/* ─── ROW 2 LEFT: Pharmaceutical Companies Tall Radar Card (3 cols) ─── */}
          <motion.article
            variants={bentoItem}
            className="petal-card-flip group flex flex-col justify-between border border-line/80 bg-paper p-7 text-center shadow-[0_22px_54px_-36px_rgb(87_74_142/0.25)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-steel lg:col-span-3"
          >
            <div className="pt-2">
              <TargetRadarVisual />
            </div>

            <div className="mt-6">
              <h3 className="title text-[1.45rem] leading-[1.16] text-ink">
                Pharmaceutical
                <br />
                Companies
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-ink-2">
                Curated MDR pathogen datasets, resistance epidemiology, and
                antimicrobial R&amp;D support.
              </p>
              <div className="mt-5 flex justify-center border-t border-line/70 pt-4">
                <PartnerLink />
              </div>
            </div>
          </motion.article>

          {/* ─── ROW 2 CENTER: Split Stack (6 cols) ─── */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Top Wide Card: Biotechnology Companies with fanned card deck */}
            <motion.article
              variants={bentoItem}
              className="petal-card group flex flex-1 flex-col items-center justify-between gap-6 overflow-hidden border border-line/80 bg-paper p-7 shadow-[0_22px_54px_-36px_rgb(87_74_142/0.25)] transition-[border-color,box-shadow] duration-300 hover:border-steel sm:flex-row sm:p-8"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-plum uppercase">
                    Translational R&amp;D
                  </span>
                  <h3 className="title mt-2 text-[clamp(1.35rem,2.1vw,1.8rem)] text-ink">
                    Biotechnology Companies
                  </h3>
                  <p className="mt-2.5 max-w-[32ch] text-sm leading-relaxed text-ink-2">
                    Computational phage-host matching, companion analytics, and
                    joint translational R&amp;D.
                  </p>
                </div>
                <div className="mt-6">
                  <PartnerLink />
                </div>
              </div>

              <BiotechCardDeck />
            </motion.article>

            {/* Bottom 2-Column Mini Metric Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Research Institutions */}
              <motion.article
                variants={bentoItem}
                className="petal-card group flex flex-col justify-between border border-line/80 bg-paper p-6 shadow-[0_18px_46px_-34px_rgb(87_74_142/0.22)] transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-steel"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="title text-lg text-ink">
                    Research Institutions
                  </h3>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px_3px] bg-accent-soft text-azure">
                    <Building2 size={15} strokeWidth={2} />
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-ink-2">
                  Cloud-native multi-omics workflows, knowledge graph APIs, and
                  joint grant collaborations.
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-line/70 pt-3.5">
                  <PartnerLink />
                  <span className="rounded-full border border-azure/20 bg-accent-soft px-2.5 py-0.5 text-[10px] font-semibold text-azure">
                    Multi-Omics
                  </span>
                </div>
              </motion.article>

              {/* Public Health Agencies */}
              <motion.article
                variants={bentoItem}
                className="petal-card-flip group flex flex-col justify-between border border-line/80 bg-paper p-6 shadow-[0_18px_46px_-34px_rgb(87_74_142/0.22)] transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-steel"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="title text-lg text-ink">
                    Public Health Agencies
                  </h3>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px_3px] bg-success-soft text-[#2c6b48]">
                    <Globe2 size={15} strokeWidth={2} />
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-ink-2">
                  Genomic epidemiology, WHO GLASS-aligned AMR surveillance, and
                  outbreak early warnings.
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-line/70 pt-3.5">
                  <PartnerLink />
                  <span className="rounded-full border border-[#6ba985]/30 bg-success-soft px-2.5 py-0.5 text-[10px] font-semibold text-[#2c6b48]">
                    WHO GLASS
                  </span>
                </div>
              </motion.article>
            </div>
          </div>

          {/* ─── ROW 2 RIGHT: Government Organizations Bold Accent Card (3 cols) ─── */}
          <motion.article
            variants={bentoItem}
            className="petal-card group relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-primary via-[#856ab2] to-[#5e7cc4] p-7 text-white shadow-[0_26px_60px_-30px_rgb(87_74_142/0.5)] transition-transform duration-300 hover:-translate-y-0.5 lg:col-span-3"
          >
            {/* Soft ambient light sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-white/15 blur-2xl"
            />

            <div className="relative flex items-center justify-between">
              <span className="text-xs font-semibold tracking-[0.12em] text-white/85 uppercase">
                Sovereign Stack
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-[11px_3px] bg-white/20 text-white backdrop-blur-sm">
                <Landmark size={17} strokeWidth={2} />
              </span>
            </div>

            <div className="relative my-8">
              <p className="font-title text-[clamp(2.8rem,4.4vw,3.9rem)] leading-none font-semibold tracking-[-0.05em] tabular-nums">
                100%
              </p>
              <span className="mt-3 flex items-center gap-1.5 text-xs font-medium text-white/85">
                <ShieldCheck size={14} />
                Privacy-Preserving Residency
              </span>
            </div>

            <div className="relative border-t border-white/25 pt-4">
              <h3 className="title text-xl text-white">
                Government Organizations
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/85">
                Sovereign national and regional infectious disease intelligence
                infrastructure.
              </p>
              <div className="mt-4">
                <PartnerLink light />
              </div>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
};

export default PartnerSectorsSection;
