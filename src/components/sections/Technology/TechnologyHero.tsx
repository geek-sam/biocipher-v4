import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import PageHead from "../../common/PageHead";
import EditorialHeroTitle from "../../common/EditorialHeroTitle";

const highlights = [
  "4-Layer Modular Stack",
  "20-Year Horizon Roadmap",
  "API-First & Cloud-Native",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.25 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const TechnologyHero: React.FC = () => {
  const scrollToLayers = () => {
    document
      .getElementById("architecture-layers")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section aria-label="Technology architecture and 20-year vision">
      <PageHead fade>
        <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase sm:text-sm">
          Technology Architecture &amp; 20-Year Vision
        </p>

        <EditorialHeroTitle
          lines={[
            { text: "API-First,", tone: "muted" },
            { text: "Cloud-Native &", tone: "muted" },
            { text: "Built to Evolve With", tone: "strong" },
            { text: "Biological AI.", tone: "strong" },
          ]}
        />

        <p className="lede mt-6 max-w-[44em] text-ink-2">
          Our modular four-layer architecture decouples wet-lab data generation
          from computational pipelines, knowledge graphs, and clinical
          delivery—preventing technological obsolescence as sequencing and AI
          advance.
        </p>

        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center gap-2.5"
          >
            {highlights.map((label) => (
              <motion.span
                key={label}
                variants={itemVariants}
                className="rounded-[14px_4px] border border-line bg-paper/90 px-3.5 py-2 text-xs font-medium text-ink-2 shadow-xs backdrop-blur-sm sm:text-[13px]"
              >
                {label}
              </motion.span>
            ))}
          </motion.div>

          <button
            type="button"
            onClick={scrollToLayers}
            className="btn btn-night w-fit shrink-0"
          >
            Explore Architecture
            <ArrowDownRight size={18} strokeWidth={2} />
          </button>
        </div>
      </PageHead>
    </section>
  );
};

export default TechnologyHero;
