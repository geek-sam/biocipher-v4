import React from "react";
import { motion } from "framer-motion";
import { Scan } from "../../common/Reveal";

const horizons = [
  {
    stage: "Stage 01 • Immediate Foundation",
    status: "Commercial Today",
    dot: "bg-[#6ba985]",
    badge: "border-[#6ba985]/35 bg-success-soft text-[#2c6b48]",
    title: "Biological Data Generation & Clinical Analytics",
    description:
      "Commercial molecular/genomic data generation, bioinformatics workflows, and hospital AMR intelligence establishing high-quality longitudinal datasets.",
    image: "/services/service-01.jpg",
    imageAlt: "Molecular diagnostics and genomic data generation",
  },
  {
    stage: "Stage 02 • Scalable Platform",
    status: "Enterprise Scaling",
    dot: "bg-sky",
    badge: "border-azure/25 bg-accent-soft text-azure",
    title: "Recurring Intelligence SaaS & Surveillance Networks",
    description:
      "Enterprise subscriptions for hospital infection intelligence, clinician decision support, genomic epidemiology, and biological data APIs.",
    image: "/services/service-04.jpg",
    imageAlt: "Epidemiological surveillance network intelligence",
  },
  {
    stage: "Stage 03 • Long-Term Innovation",
    status: "R&D & Co-Development",
    dot: "bg-warning",
    badge: "border-warning/45 bg-warning-soft text-[#8a5d17]",
    title: "Biological AI & Therapeutic Co-Development",
    description:
      "Domain-specific microbial foundation models, computational bacteriophage discovery, and antimicrobial target identification with global pharma.",
    image: "/services/service-05.jpg",
    imageAlt: "Computational bacteriophage and antimicrobial discovery",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const TrajectorySection: React.FC = () => {
  return (
    <section
      aria-label="Three-horizon evolution strategy"
      className="sheet sheet-flip under-sheet bg-paper text-ink"
    >
      <div className="shell pt-20 md:pt-28">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase">
            Corporate Trajectory
          </p>
          <Scan
            as="h2"
            className="display mt-2.5 max-w-[16em] !text-[clamp(1.85rem,3.6vw,3.35rem)] text-ink"
          >
            Three-Horizon Evolution Strategy
          </Scan>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          className="mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-3 md:gap-6"
        >
          {horizons.map((horizon, index) => (
            <motion.article
              key={horizon.stage}
              variants={cardVariants}
              className={`group flex flex-col overflow-hidden border border-line/80 bg-mist/55 shadow-[0_20px_50px_-34px_rgb(87_74_142/0.22)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-steel hover:shadow-[0_28px_60px_-32px_rgb(87_74_142/0.3)] ${
                index % 2 === 1 ? "petal-card-flip" : "petal-card"
              }`}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={horizon.image}
                  alt={horizon.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mist via-mist/25 to-transparent" />
              </div>

              <div className="flex flex-1 flex-col p-6 pt-3 sm:p-7 sm:pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span className="text-xs font-medium text-ink-2">
                    {horizon.stage}
                  </span>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${horizon.badge}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${horizon.dot}`} />
                    {horizon.status}
                  </span>
                </div>

                <h3 className="title mt-4 text-xl leading-[1.22] text-ink sm:text-[1.35rem]">
                  {horizon.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-2">
                  {horizon.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrajectorySection;
