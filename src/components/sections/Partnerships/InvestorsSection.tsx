import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Scan, Unfold } from "../../common/Reveal";

const phases = [
  {
    step: "01. Near-Term",
    title: "Data & Analytics",
    description: "Genomics, bioinformatics & hospital intelligence.",
    accent: "text-[#2c6b48]",
    bar: "bg-[#6ba985]",
  },
  {
    step: "02. Medium-Term",
    title: "Recurring SaaS",
    description: "AMR intelligence, surveillance & enterprise APIs.",
    accent: "text-azure",
    bar: "bg-sky",
  },
  {
    step: "03. Long-Term",
    title: "Bio-AI & Therapeutics",
    description: "Phage discovery, foundation models & pharma IP.",
    accent: "text-[#8a5d17]",
    bar: "bg-warning",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const InvestorsSection: React.FC = () => {
  return (
    <section
      aria-label="For global investors"
      className="sheet sheet-flip under-sheet bg-[#f4f1fa] text-ink"
    >
      <div className="shell pt-20 md:pt-28">
        <div className="petal-card relative overflow-hidden border border-line/80 bg-paper p-7 shadow-[0_28px_70px_-40px_rgb(87_74_142/0.28)] sm:p-10 lg:p-14">
          {/* Soft light wing glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-28 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,#95d4f633_0%,transparent_68%)]"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:gap-12">
            {/* Left Content & 3 Horizons */}
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase">
                For Global Investors
              </p>

              <Scan
                as="h2"
                className="display mt-3 max-w-[16em] !text-[clamp(1.75rem,3.1vw,2.85rem)] !leading-[1.08] text-ink"
              >
                A Disciplined Path from Immediate Commercial Traction to
                Deep-Tech Platform IP
              </Scan>

              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-2">
                BioCipher.ai bridges a critical global gap: building
                high-resolution infectious disease datasets from high-burden
                clinical environments in India while architecting a cloud-native
                intelligence platform for international healthcare and biopharma
                markets.
              </p>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
              >
                {phases.map((phase) => (
                  <motion.div
                    key={phase.step}
                    variants={cardVariants}
                    className="relative overflow-hidden rounded-[18px_5px] border border-line/80 bg-mist/65 p-5"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-1 ${phase.bar}`}
                    />
                    <p
                      className={`text-[11px] font-semibold tracking-[0.12em] uppercase ${phase.accent}`}
                    >
                      {phase.step}
                    </p>
                    <h3 className="title mt-2 text-base text-ink">
                      {phase.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-2">
                      {phase.description}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right: Investor Relations Desk Card */}
            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="petal-card-flip flex flex-col overflow-hidden border border-line/80 bg-mist/70 shadow-[0_18px_46px_-34px_rgb(87_74_142/0.25)]"
            >
              <Unfold className="h-44 sm:h-48">
                <img
                  src="/images/api-first.png"
                  alt="Cloud-native biological intelligence architecture"
                  className="h-full w-full object-cover"
                />
              </Unfold>

              <div className="p-6 sm:p-8">
                <h3 className="title text-xl text-ink">
                  Investor Relations Desk
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">
                  Request our corporate overview, technology architecture brief,
                  and strategic roadmap directly from the founders&apos; office.
                </p>

                <a href="/contact" className="btn btn-night mt-6 w-full">
                  <span>Connect with Investor Relations</span>
                  <ArrowRight size={17} strokeWidth={2} />
                </a>
              </div>
            </motion.aside>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InvestorsSection;
