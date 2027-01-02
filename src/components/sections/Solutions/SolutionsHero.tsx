import React from "react";
import { motion } from "framer-motion";
import PageHead from "../../common/PageHead";
import EditorialHeroTitle from "../../common/EditorialHeroTitle";

const stats = [
  { value: "07", label: "Solution Domains", tint: "text-primary-dark" },
  { value: "03", label: "Commercial Today", tint: "text-[#2c6b48]" },
  { value: "04", label: "Enterprise Scaling", tint: "text-azure" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.25 },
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

const SolutionsHero: React.FC = () => {
  return (
    <section aria-label="Commercial and enterprise solutions">
      <PageHead fade>
        <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase sm:text-sm">
          Commercial &amp; Enterprise Solutions
        </p>

        <EditorialHeroTitle
          lines={[
            { text: "Actionable", tone: "muted" },
            { text: "Infectious Disease", tone: "muted" },
            { text: "Intelligence Across", tone: "strong" },
            { text: "Seven Domains.", tone: "strong" },
          ]}
        />

        <p className="lede mt-6 max-w-[46em] text-ink-2">
          Every BioCipher.ai solution is transparently labeled by commercial
          readiness and regulatory scope—supporting hospitals, laboratories,
          public health networks, and biopharma researchers.
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="flex items-baseline gap-2.5 rounded-[16px_4px] border border-line bg-paper px-4 py-2.5 shadow-xs"
            >
              <span
                className={`font-title text-xl font-semibold tabular-nums ${stat.tint}`}
              >
                {stat.value}
              </span>
              <span className="text-xs font-medium text-ink-2">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </PageHead>
    </section>
  );
};

export default SolutionsHero;
