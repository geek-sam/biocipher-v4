import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import PageHead from "../../common/PageHead";
import EditorialHeroTitle from "../../common/EditorialHeroTitle";

const stats = [
  { label: "Partner Sectors", value: "08" },
  { label: "Growth Horizons", value: "03" },
  { label: "Architecture", value: "Global" },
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

const PartnershipsHero: React.FC = () => {
  const scrollToSectors = () => {
    document
      .getElementById("partner-sectors")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section aria-label="Industries and strategic partnerships">
      <PageHead fade>
        <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase sm:text-sm">
          Industries &amp; Strategic Partnerships
        </p>

        <EditorialHeroTitle
          lines={[
            { text: "Partnering Across", tone: "muted" },
            { text: "Clinical Care,", tone: "muted" },
            { text: "Public Health,", tone: "strong" },
            { text: "Research & Biopharma.", tone: "strong" },
          ]}
        />

        <p className="lede mt-6 max-w-[44em] text-ink-2">
          BioCipher.ai collaborates with institutions worldwide to turn
          infectious disease data into a shared, defensible clinical and
          scientific asset.
        </p>

        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center gap-3"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="flex items-baseline gap-2 rounded-[16px_4px] border border-line bg-paper px-4 py-2.5 shadow-xs"
              >
                <span className="font-title text-lg font-semibold text-primary-dark tabular-nums">
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-ink-2">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <button
            type="button"
            onClick={scrollToSectors}
            className="btn btn-night w-fit shrink-0"
          >
            Explore Sectors
            <ArrowDownRight size={18} strokeWidth={2} />
          </button>
        </div>
      </PageHead>
    </section>
  );
};

export default PartnershipsHero;
