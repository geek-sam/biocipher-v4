import React from "react";
import { motion } from "framer-motion";
import { Globe2 } from "lucide-react";
import PageHead from "../../common/PageHead";
import EditorialHeroTitle from "../../common/EditorialHeroTitle";

const regions = [
  "Asia",
  "Australia",
  "Middle East",
  "Europe",
  "North America",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.3 },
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

const AboutHero: React.FC = () => {
  return (
    <section aria-label="About BioCipher Labs Private Limited">
      <PageHead fade>
        <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase sm:text-sm">
          About Biocipher Labs Private Limited
        </p>

        <EditorialHeroTitle
          lines={[
            { text: "Building", tone: "muted" },
            { text: "The Global", tone: "muted" },
            { text: "Intelligence For", tone: "strong" },
            { text: "Infectious Diseases.", tone: "strong" },
          ]}
        />

        <p className="lede mt-6 max-w-[46em] text-ink-2">
          Originated in India with international architectural standards,
          BioCipher.ai operates at the intersection of molecular biology,
          microbial genomics, computational AI, and healthcare
          technology—serving Asia, Australia, the Middle East, Europe, and North
          America.
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-9 flex flex-wrap items-center gap-2.5"
        >
          <motion.span
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-[14px_4px] bg-primary-soft px-3.5 py-2 text-xs font-semibold text-primary-dark sm:text-[13px]"
          >
            <Globe2 size={15} strokeWidth={2} />
            Global Footprint
          </motion.span>
          {regions.map((region) => (
            <motion.span
              key={region}
              variants={itemVariants}
              className="rounded-[14px_4px] border border-line bg-paper px-3.5 py-2 text-xs font-medium text-ink-2 sm:text-[13px]"
            >
              {region}
            </motion.span>
          ))}
        </motion.div>
      </PageHead>
    </section>
  );
};

export default AboutHero;
