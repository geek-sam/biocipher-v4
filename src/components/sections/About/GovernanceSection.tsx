import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Scan, Unfold } from "../../common/Reveal";

const principles = [
  "Evidence-based claims; zero hype or unvalidated AI diagnostics.",
  "Patient consent and sovereign data governance from day one.",
  "Interoperable, open-standards architecture built for 20-year longevity.",
];

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const GovernanceSection: React.FC = () => {
  return (
    <section
      aria-label="Leadership and scientific ecosystem"
      className="sheet under-sheet bg-[#f4f1fa] text-ink"
    >
      <div className="shell pt-20 md:pt-28">
        <div className="petal-card border border-line/80 bg-paper p-7 shadow-[0_24px_60px_-38px_rgb(87_74_142/0.25)] sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
            {/* Left Copy */}
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase">
                Leadership &amp; Scientific Ecosystem
              </p>

              <Scan
                as="h2"
                className="title mt-3 text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.15] text-ink"
              >
                Founder-Led, Multidisciplinary Scientific Governance
              </Scan>

              <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-ink-2">
                Biocipher Labs Private Limited is led by founders uniting
                molecular biology, clinical microbiology, computational
                genomics, and enterprise AI engineering. Rather than operating
                as a siloed lab or generic software shop, we collaborate with an
                international advisory ecosystem spanning infectious disease
                clinicians, antimicrobial stewardship specialists, genomic
                epidemiologists, and deep-tech architects.
              </p>
            </div>

            {/* Right Principles Card */}
            <div className="rounded-[24px_6px] border border-line/80 bg-mist/70 p-6 sm:p-8">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-primary-dark uppercase">
                Non-Negotiable Scientific Principles
              </p>

              <motion.ul
                variants={listVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="mt-5 space-y-4"
              >
                {principles.map((principle) => (
                  <motion.li
                    key={principle}
                    variants={itemVariants}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                  >
                    <CheckCircle2
                      size={18}
                      strokeWidth={2}
                      className="mt-0.5 shrink-0 text-[#2c6b48]"
                    />
                    <span>{principle}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </div>

        {/* Supporting Scientific Collaboration Imagery */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-[1.35fr_1fr] md:gap-8">
          <Unfold className="h-[260px] sm:h-[360px] md:h-[460px]">
            <img
              src="/about/about-1.png"
              alt="BioCipher scientific and engineering collaboration"
              className="h-full w-full object-cover"
            />
          </Unfold>
          <Unfold className="h-[260px] sm:h-[360px] md:mt-16 md:h-[460px]">
            <img
              src="/about/about-2.png"
              alt="BioCipher multidisciplinary research team"
              className="h-full w-full object-cover"
            />
          </Unfold>
        </div>
      </div>
    </section>
  );
};

export default GovernanceSection;
