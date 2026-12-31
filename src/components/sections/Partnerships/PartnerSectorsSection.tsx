import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Dna,
  FlaskConical,
  Globe2,
  Hospital,
  Landmark,
  Microscope,
  Network,
} from "lucide-react";
import { Scan, Unfold } from "../../common/Reveal";

const sectors = [
  {
    title: "Hospitals",
    description:
      "Ward-level AMR intelligence, HAI cluster detection, and antimicrobial stewardship support.",
    icon: Hospital,
    tint: "bg-accent-soft text-azure",
  },
  {
    title: "Healthcare Networks",
    description:
      "Multi-site harmonized microbiology analytics and centralized infection control benchmarking.",
    icon: Network,
    tint: "bg-primary-soft text-primary-dark",
  },
  {
    title: "Diagnostic Laboratories",
    description:
      "Scalable bioinformatics, WGS/metagenomics pipelines, and structured genomic reporting.",
    icon: Microscope,
    tint: "bg-success-soft text-[#2c6b48]",
  },
  {
    title: "Pharmaceutical Companies",
    description:
      "Curated MDR pathogen datasets, resistance epidemiology, and antimicrobial R&D support.",
    icon: FlaskConical,
    tint: "bg-warning-soft text-[#8a5d17]",
  },
  {
    title: "Biotechnology Companies",
    description:
      "Computational phage-host matching, companion analytics, and joint translational R&D.",
    icon: Dna,
    tint: "bg-[#f3ebf6] text-plum",
  },
  {
    title: "Research Institutions",
    description:
      "Cloud-native multi-omics workflows, knowledge graph APIs, and joint grant collaborations.",
    icon: Building2,
    tint: "bg-accent-soft text-azure",
  },
  {
    title: "Public Health Agencies",
    description:
      "Genomic epidemiology, WHO GLASS-aligned AMR surveillance, and outbreak early warnings.",
    icon: Globe2,
    tint: "bg-success-soft text-[#2c6b48]",
  },
  {
    title: "Government Organizations",
    description:
      "Sovereign, privacy-preserving national and regional infectious disease intelligence infrastructure.",
    icon: Landmark,
    tint: "bg-primary-soft text-primary-dark",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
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

const PartnerSectorsSection: React.FC = () => {
  return (
    <section
      id="partner-sectors"
      aria-label="Partner sectors"
      className="sheet under-sheet bg-mist text-ink"
    >
      <div className="shell pt-20 md:pt-28">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase">
              Ecosystem Coverage
            </p>
            <Scan
              as="h2"
              className="display mt-2.5 max-w-[16em] !text-[clamp(1.85rem,3.5vw,3.25rem)] text-ink"
            >
              Built for Every Stakeholder Fighting Infectious Disease
            </Scan>
          </div>

          <Unfold className="h-[190px] sm:h-[220px]">
            <img
              src="/images/clinical-rnd.png"
              alt="Collaborative clinical research and laboratory partnership"
              className="h-full w-full object-cover"
            />
          </Unfold>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4"
        >
          {sectors.map((sector, index) => {
            const Icon = sector.icon;
            return (
              <motion.article
                key={sector.title}
                variants={cardVariants}
                className={`group flex h-full flex-col justify-between border border-line/80 bg-paper p-6 shadow-[0_18px_46px_-34px_rgb(87_74_142/0.22)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-steel hover:shadow-[0_28px_60px_-32px_rgb(87_74_142/0.32)] sm:p-7 ${
                  index % 2 === 1 ? "petal-card-flip" : "petal-card"
                }`}
              >
                <div>
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-[14px_4px] transition-transform duration-300 group-hover:scale-105 ${sector.tint}`}
                  >
                    <Icon size={20} strokeWidth={1.9} />
                  </span>

                  <h3 className="title mt-5 text-[1.18rem] leading-snug text-ink">
                    {sector.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                    {sector.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-line/70 pt-4">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-azure transition-colors hover:text-primary-dark sm:text-[13px]"
                  >
                    <span>Partner With Us</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default PartnerSectorsSection;
