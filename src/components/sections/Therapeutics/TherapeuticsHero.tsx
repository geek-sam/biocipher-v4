import React from "react";
import { motion } from "framer-motion";
import { FlaskConical } from "lucide-react";
import PageHead from "../../common/PageHead";
import { Scan } from "../../common/Reveal";

const TherapeuticsHero: React.FC = () => {
  return (
    <section aria-label="Therapeutics R&D and co-development pipeline">
      <PageHead fade>
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-warning/45 bg-warning-soft px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#8a5d17] uppercase"
        >
          <FlaskConical size={14} strokeWidth={2} />
          R&amp;D &amp; Co-Development Pipeline
        </motion.span>

        <Scan
          as="h1"
          className="display mt-5 max-w-[16em] !text-[clamp(2.35rem,5.4vw,5.25rem)] !leading-[1.02] text-ink"
        >
          Translating Pathogen Intelligence into Next-Generation Therapeutic
          Discovery
        </Scan>

        <p className="lede mt-6 max-w-[46em] text-ink-2">
          BioCipher.ai leverages longitudinal multidrug-resistant (MDR) pathogen
          datasets and computational biology to support bacteriophage discovery,
          antimicrobial target identification, and biopharma R&amp;D
          co-development.
        </p>
      </PageHead>
    </section>
  );
};

export default TherapeuticsHero;
