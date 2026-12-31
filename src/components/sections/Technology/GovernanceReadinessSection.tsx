import React from "react";
import { motion } from "framer-motion";
import { Globe2, Lock, Scale } from "lucide-react";
import { Scan, Unfold } from "../../common/Reveal";

const governanceItems = [
  {
    title: "India DPDP Act 2023 & ABDM",
    description:
      "Consent-first data fiduciary principles, purpose limitation, and interoperability with India's Ayushman Bharat Digital Mission (ABDM) health-data exchange standards.",
    icon: Lock,
    highlight: false,
  },
  {
    title: "Global Privacy & Cross-Border Controls",
    description:
      "EU GDPR-aligned de-identification, role-based access control, encryption at rest/in transit, and sovereign regional cloud deployment options.",
    icon: Globe2,
    highlight: false,
  },
  {
    title: "SaMD / CDSCO / FDA Separation",
    description:
      "Strict architectural and commercial separation between Research Use Only (RUO) analytics, clinician-assisted decision support, and regulated Software as a Medical Device (SaMD) pathways.",
    icon: Scale,
    highlight: true,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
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

const GovernanceReadinessSection: React.FC = () => {
  return (
    <section
      aria-label="Data governance and regulatory readiness"
      className="sheet under-sheet bg-paper text-ink"
    >
      <div className="shell pt-20 md:pt-28">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase">
              Trust, Privacy &amp; Compliance
            </p>
            <Scan
              as="h2"
              className="display mt-2.5 max-w-[16em] !text-[clamp(1.85rem,3.4vw,3.1rem)] text-ink"
            >
              Data Governance &amp; Regulatory Readiness
            </Scan>
          </div>

          <Unfold className="h-[190px] sm:h-[220px]">
            <img
              src="/images/compliance.png"
              alt="Data governance and regulatory readiness framework"
              className="h-full w-full object-cover"
            />
          </Unfold>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6"
        >
          {governanceItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                variants={cardVariants}
                className={`flex flex-col border p-6 shadow-[0_18px_46px_-34px_rgb(87_74_142/0.2)] sm:p-8 ${
                  index % 2 === 1 ? "petal-card-flip" : "petal-card"
                } ${
                  item.highlight
                    ? "border-warning/45 bg-warning-soft"
                    : "border-line/80 bg-mist/60"
                }`}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-[12px_4px] ${
                    item.highlight
                      ? "bg-warning/20 text-[#8a5d17]"
                      : "bg-primary-soft text-primary-dark"
                  }`}
                >
                  <Icon size={18} strokeWidth={2} />
                </span>

                <h3 className="title mt-5 text-xl text-ink">{item.title}</h3>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    item.highlight ? "text-ink" : "text-ink-2"
                  }`}
                >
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

export default GovernanceReadinessSection;
