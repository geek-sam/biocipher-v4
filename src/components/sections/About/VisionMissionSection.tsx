import React from "react";
import { motion } from "framer-motion";
import { Compass, Sparkles } from "lucide-react";

const pillars = [
  {
    eyebrow: "Our Vision",
    title: "A World Where Biological Intelligence Outpaces Pathogen Evolution",
    description:
      "We envision a globally connected infectious disease ecosystem where every biological sample strengthens clinical precision, informs population surveillance, and accelerates the discovery of next-generation therapeutics.",
    image: "/services/service-02.jpg",
    imageAlt: "Computational biological intelligence visualization",
    icon: Sparkles,
    flip: false,
    accentClass: "bg-primary-soft text-primary-dark",
  },
  {
    eyebrow: "Our Mission",
    title: "From Biological Data to Actionable Healthcare Intelligence",
    description:
      "To build scientifically rigorous, interoperable, and privacy-preserving platforms that transform molecular, genomic, and clinical data into decision-ready intelligence for hospitals, researchers, public health agencies, and biopharma innovators.",
    image: "/services/service-03.jpg",
    imageAlt: "Clinical and precision medicine intelligence",
    icon: Compass,
    flip: true,
    accentClass: "bg-accent-soft text-azure",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const VisionMissionSection: React.FC = () => {
  return (
    <section
      aria-label="Our vision and mission"
      className="sheet under-sheet bg-mist text-ink"
    >
      <div className="shell pt-20 md:pt-28">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8"
        >
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.eyebrow}
                variants={cardVariants}
                className={`group flex flex-col overflow-hidden border border-line/80 bg-paper shadow-[0_24px_60px_-38px_rgb(87_74_142/0.25)] transition-shadow duration-500 hover:shadow-[0_32px_70px_-34px_rgb(87_74_142/0.35)] ${
                  item.flip ? "petal-card-flip" : "petal-card"
                }`}
              >
                <div className="relative h-48 overflow-hidden sm:h-56">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/25 to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-7 pt-4 sm:p-10 sm:pt-5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-[10px_3px] ${item.accentClass}`}
                    >
                      <Icon size={16} strokeWidth={2} />
                    </span>
                    <p className="text-xs font-semibold tracking-[0.15em] text-azure uppercase">
                      {item.eyebrow}
                    </p>
                  </div>

                  <h2 className="title mt-4 text-[clamp(1.45rem,2.4vw,2.05rem)] leading-[1.2] text-ink">
                    {item.title}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-ink-2">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default VisionMissionSection;
