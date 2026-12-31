import React from "react";
import { motion } from "framer-motion";
import { Cpu, Database, Microscope, Server } from "lucide-react";
import { Scan, Unfold } from "../../common/Reveal";

const layers = [
  {
    layer: "Layer 01",
    title: "Wet-Lab & Multi-Omics Generation",
    description:
      "Hardware-agnostic ingestion across short-read, long-read, targeted molecular, and phenotypic AST systems.",
    icon: Microscope,
    tint: "bg-success-soft text-[#2c6b48]",
  },
  {
    layer: "Layer 02",
    title: "Cloud-Native Data & Knowledge Graph",
    description:
      "Containerized bioinformatics, immutable provenance, and structured pathogen-AMR-host biological knowledge graphs.",
    icon: Database,
    tint: "bg-accent-soft text-azure",
  },
  {
    layer: "Layer 03",
    title: "AI/ML & Future Bio-Foundation Models",
    description:
      "Predictive AMR modeling, outbreak clustering, and pluggable genomic foundation model interfaces.",
    icon: Cpu,
    tint: "bg-primary-soft text-primary-dark",
  },
  {
    layer: "Layer 04",
    title: "Interoperable API & Clinical Delivery",
    description:
      "HL7 FHIR, ABDM-ready connectors, hospital stewardship dashboards, and enterprise pharma data APIs.",
    icon: Server,
    tint: "bg-warning-soft text-[#8a5d17]",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const ArchitectureLayersSection: React.FC = () => {
  return (
    <section
      id="architecture-layers"
      aria-label="Modular four-layer technology architecture"
      className="sheet under-sheet bg-mist text-ink"
    >
      <div className="shell pt-20 md:pt-28">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase">
              System Design
            </p>
            <Scan
              as="h2"
              className="display mt-2.5 max-w-[16em] !text-[clamp(1.85rem,3.5vw,3.25rem)] text-ink"
            >
              Modular 4-Layer Technology Architecture
            </Scan>
          </div>

          <Unfold className="h-[190px] sm:h-[220px]">
            <img
              src="/images/api-first.png"
              alt="API-first cloud-native biological intelligence platform"
              className="h-full w-full object-cover"
            />
          </Unfold>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4"
        >
          {layers.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.layer}
                variants={cardVariants}
                className={`group flex h-full flex-col border border-line/80 bg-paper p-6 shadow-[0_18px_46px_-34px_rgb(87_74_142/0.22)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-steel hover:shadow-[0_28px_60px_-32px_rgb(87_74_142/0.32)] sm:p-7 ${
                  index % 2 === 1 ? "petal-card-flip" : "petal-card"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold tracking-[0.12em] text-azure uppercase">
                    {item.layer}
                  </span>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-[11px_3px] transition-transform duration-300 group-hover:scale-105 ${item.tint}`}
                  >
                    <Icon size={17} strokeWidth={1.9} />
                  </span>
                </div>

                <h3 className="title mt-5 text-[1.18rem] leading-snug text-ink">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-2">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ArchitectureLayersSection;
