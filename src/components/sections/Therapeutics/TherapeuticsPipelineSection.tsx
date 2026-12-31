import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Database,
  Dna,
  FlaskConical,
  Info,
  Microscope,
} from "lucide-react";
import { Scan, Unfold } from "../../common/Reveal";

const programs = [
  {
    title: "Bacteriophage Discovery & Characterization",
    badge: "R&D / Partner",
    description:
      "Genomic annotation of lytic bacteriophages, screening for absence of virulence/AMR/integrase genes, and host-range profiling.",
    icon: Dna,
    tint: "bg-primary-soft text-primary-dark",
  },
  {
    title: "Phage-Host Interaction Intelligence",
    badge: "R&D / Partner",
    description:
      "Machine learning models analyzing bacterial surface receptors and phage receptor-binding proteins (RBPs) to prioritize wet-lab screening.",
    icon: Microscope,
    tint: "bg-accent-soft text-azure",
  },
  {
    title: "Antimicrobial & Target Discovery Support",
    badge: "R&D / Partner",
    description:
      "Comparative genomics across MDR clinical isolates to identify conserved essential targets and resistance bypass opportunities.",
    icon: FlaskConical,
    tint: "bg-success-soft text-[#2c6b48]",
  },
  {
    title: "Curated Pathogen Datasets for Pharma R&D",
    badge: "R&D / Partner",
    description:
      "Consent-governed, de-identified genomic and phenotypic datasets from high-burden infectious disease regions for preclinical research.",
    icon: Database,
    tint: "bg-[#f3ebf6] text-plum",
  },
];

const pipelineSteps = [
  {
    label: "MDR Host Genome",
    detail: "Surface Receptors & Defense Systems",
    border: "border-azure/35 bg-accent-soft/65",
    labelColor: "text-azure",
  },
  {
    label: "Bio-AI Scoring",
    detail: "RBP-Receptor Interaction Model",
    border: "border-[#6ba985]/45 bg-success-soft/75",
    labelColor: "text-[#2c6b48]",
  },
  {
    label: "Wet-Lab Queue",
    detail: "Ranked Phage Cocktail Candidates",
    border: "border-warning/45 bg-warning-soft/85",
    labelColor: "text-[#8a5d17]",
  },
];

const candidates = [
  {
    id: "BC-PHG-104",
    score: "0.91",
    host: "K. pneumoniae (KL64)",
    mechanism: "Capsular Depolymerase Match",
    status: "Prioritized for Wet-Lab Assay",
  },
  {
    id: "BC-PHG-218",
    score: "0.86",
    host: "P. aeruginosa (MDR)",
    mechanism: "Type IV Pilus Receptor Binding",
    status: "Queued for Plaque Confirmation",
  },
  {
    id: "BC-PHG-309",
    score: "0.79",
    host: "A. baumannii (XDR)",
    mechanism: "Outer Membrane Porin Targeting",
    status: "Secondary Cocktail Screening",
  },
];

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const TherapeuticsPipelineSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState(candidates[0].id);
  const activeCandidate =
    candidates.find((c) => c.id === selectedId) ?? candidates[0];

  return (
    <section
      aria-label="Therapeutic discovery programs and phage-host interaction matrix"
      className="sheet under-sheet bg-mist text-ink"
    >
      <div className="shell pt-14 md:pt-20">
        {/* R&D Transparency Notice */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex items-start gap-3.5 rounded-[20px_6px] border border-warning/45 bg-warning-soft p-5 sm:p-6"
        >
          <Info
            size={20}
            strokeWidth={2}
            className="mt-0.5 shrink-0 text-[#8a5d17]"
          />
          <p className="text-sm leading-relaxed text-ink">
            <strong className="font-semibold text-[#8a5d17]">
              R&amp;D Transparency Notice:
            </strong>{" "}
            Initiatives presented on this page represent BioCipher.ai’s
            computational R&amp;D, research datasets, and collaborative
            co-development programs. BioCipher.ai does not market unapproved
            therapeutics; all candidate discoveries require rigorous preclinical
            and regulated clinical validation with pharmaceutical and academic
            partners.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
          {/* Left: 4 Staggered Discovery Program Cards */}
          <motion.div
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="space-y-4"
          >
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <motion.article
                  key={program.title}
                  variants={cardVariants}
                  className={`border border-line/80 bg-paper p-6 shadow-[0_18px_46px_-34px_rgb(87_74_142/0.22)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-steel hover:shadow-[0_26px_58px_-32px_rgb(87_74_142/0.3)] sm:p-7 ${
                    index % 2 === 1 ? "petal-card-flip" : "petal-card"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px_4px] ${program.tint}`}
                      >
                        <Icon size={18} strokeWidth={1.9} />
                      </span>
                      <h2 className="title max-w-[19em] text-[1.2rem] leading-snug text-ink sm:text-[1.32rem]">
                        {program.title}
                      </h2>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-warning/45 bg-warning-soft px-3 py-1 text-[11px] font-semibold text-[#8a5d17]">
                      <span className="h-1.5 w-1.5 rounded-full bg-warning" />
                      {program.badge}
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-ink-2 sm:pl-[54px]">
                    {program.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>

          {/* Right: Matrix + Co-Development Pathway */}
          <div className="space-y-6">
            {/* Light Computational Phage-Host Interaction Matrix */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="petal-card-flip border border-line/80 bg-paper p-6 shadow-[0_24px_60px_-38px_rgb(87_74_142/0.25)] sm:p-8"
            >
              <p className="text-[11px] font-semibold tracking-[0.15em] text-azure uppercase">
                Exploratory R&amp;D Pipeline • In Silico Screening
              </p>

              <Scan
                as="h2"
                className="title mt-2.5 text-[clamp(1.35rem,2.2vw,1.8rem)] text-ink"
              >
                Computational Phage-Host Interaction Matrix
              </Scan>

              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-warning/45 bg-warning-soft px-3 py-1 text-[11px] font-semibold text-[#8a5d17]">
                <span className="h-1.5 w-1.5 rounded-full bg-warning" />
                RUO / Pre-Validation
              </span>

              {/* 3-Step Screening Flow */}
              <div className="mt-6 grid grid-cols-1 gap-3 rounded-[20px_6px] border border-line/80 bg-mist/60 p-4 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center sm:gap-2">
                {pipelineSteps.map((step, i) => (
                  <React.Fragment key={step.label}>
                    <div
                      className={`rounded-[14px_4px] border p-3 text-center ${step.border}`}
                    >
                      <p
                        className={`text-[10px] font-bold tracking-[0.1em] uppercase ${step.labelColor}`}
                      >
                        {step.label}
                      </p>
                      <p className="mt-1 text-[11px] leading-snug text-ink-2">
                        {step.detail}
                      </p>
                    </div>
                    {i < pipelineSteps.length - 1 && (
                      <ArrowRight
                        size={14}
                        className="mx-auto hidden text-ink-2/60 sm:block"
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Selectable Candidate Cards */}
              <div
                role="tablist"
                aria-label="Ranked phage candidates"
                className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {candidates.map((cand) => {
                  const active = cand.id === selectedId;
                  return (
                    <button
                      key={cand.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedId(cand.id)}
                      className={`cursor-pointer rounded-[16px_4px] border p-3.5 text-left transition-all ${
                        active
                          ? "border-primary bg-primary-soft/75 shadow-sm"
                          : "border-line bg-mist/45 hover:border-steel hover:bg-mist"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                        <span className="font-mono text-primary-dark">
                          {cand.id}
                        </span>
                        <span className="text-[#8a5d17] tabular-nums">
                          {cand.score}
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-semibold text-ink">
                        {cand.host}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Predicted Mechanism Output */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCandidate.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-5 rounded-[14px_4px] border border-line/80 bg-mist/55 px-4 py-3 text-xs"
                >
                  <p className="text-ink-2">
                    <strong className="font-semibold text-ink">
                      Predicted Mechanism:
                    </strong>{" "}
                    {activeCandidate.mechanism}
                  </p>
                  <p className="mt-1 font-semibold text-[#8a5d17]">
                    {activeCandidate.status}
                  </p>
                </motion.div>
              </AnimatePresence>
            </motion.article>

            {/* Co-Development Partnership Pathway */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="petal-card overflow-hidden border border-line/80 bg-paper shadow-[0_24px_60px_-38px_rgb(87_74_142/0.25)]"
            >
              <Unfold className="h-44 sm:h-48">
                <img
                  src="/services/service-05.jpg"
                  alt="Biopharma and bacteriophage R&D co-development"
                  className="h-full w-full object-cover"
                />
              </Unfold>

              <div className="p-6 sm:p-8">
                <p className="text-[11px] font-semibold tracking-[0.15em] text-azure uppercase">
                  Biopharma &amp; Biotech Engagement
                </p>
                <h3 className="title mt-2 text-2xl text-ink">
                  Co-Development Partnership Pathway
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">
                  We partner with pharmaceutical companies, phage biotechs, and
                  academic centers through structured data licensing, joint
                  computational discovery, and translational co-development
                  agreements.
                </p>

                <a href="/contact" className="btn btn-night mt-6">
                  <span>Initiate Therapeutic R&amp;D Discussion</span>
                  <ArrowRight size={17} strokeWidth={2} />
                </a>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TherapeuticsPipelineSection;
