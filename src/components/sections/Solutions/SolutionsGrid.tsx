import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Filter,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";
import {
  readinessStyles,
  solutionCategories,
  solutions,
  type SolutionCategory,
  type SolutionItem,
} from "../../../data/solutionsData";

const SolutionCard: React.FC<{
  solution: SolutionItem;
  flip: boolean;
  onSelect: (item: SolutionItem) => void;
}> = ({ solution, flip, onSelect }) => {
  const readiness = readinessStyles[solution.readiness];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelect(solution)}
      className={`group flex h-full cursor-pointer flex-col overflow-hidden border border-line/80 bg-paper shadow-[0_18px_48px_-34px_rgb(87_74_142/0.22)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-steel hover:shadow-[0_28px_62px_-30px_rgb(87_74_142/0.32)] ${
        flip ? "petal-card-flip" : "petal-card"
      }`}
    >
      {/* Clean Visual Header */}
      <div className="relative h-40 overflow-hidden bg-mist sm:h-44">
        <img
          src={solution.image}
          alt={solution.imageAlt}
          className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
        <span
          aria-hidden="true"
          className="absolute top-3.5 left-4 rounded-[10px_3px] bg-paper/92 px-2.5 py-1 text-[11px] font-bold text-primary-dark tabular-nums shadow-xs backdrop-blur-sm"
        >
          {solution.index}
        </span>
      </div>

      {/* Minimal, Scannable Card Face */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold tracking-[0.13em] text-azure uppercase">
              {solution.category}
            </span>
            <span
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${readiness.badge}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${readiness.dot}`} />
              {solution.readiness}
            </span>
          </div>

          <h2 className="title mt-3.5 text-[1.25rem] leading-[1.22] text-ink sm:text-[1.35rem]">
            {solution.title}
          </h2>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-2">
            {solution.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-line/70 pt-4">
          <span className="text-xs font-semibold text-azure transition-colors group-hover:text-primary-dark">
            View capabilities &amp; scope
          </span>
          <ArrowUpRight
            size={16}
            className="text-azure transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary-dark"
          />
        </div>
      </div>
    </motion.article>
  );
};

const SolutionsGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"All" | SolutionCategory>(
    "All",
  );
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(
    null,
  );

  const filteredSolutions =
    activeCategory === "All"
      ? solutions
      : solutions.filter((item) => item.category === activeCategory);

  return (
    <section
      aria-label="Solution domains"
      className="sheet under-sheet z-20 bg-mist text-ink"
    >
      <div className="shell relative z-10 pt-14 md:pt-20">
        {/* Filter Bar */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-[12px_4px] border border-line bg-paper text-ink-2 sm:flex">
              <Filter size={15} strokeWidth={2} />
            </span>

            <div
              role="tablist"
              aria-label="Filter solutions by domain"
              className="process-mobile-carousel -mx-1 flex max-w-full items-center gap-2 overflow-x-auto px-1 py-1"
            >
              {solutionCategories.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`relative flex min-h-10 shrink-0 cursor-pointer items-center gap-2 px-4 text-xs font-semibold whitespace-nowrap transition-colors sm:text-[13px] ${
                      isSelected
                        ? "text-white"
                        : "rounded-[14px_4px] border border-line bg-paper text-ink-2 hover:border-steel hover:text-ink"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="solutions-active-filter"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-[14px_4px] bg-primary shadow-[0_12px_26px_-14px_rgb(87_74_142/0.5)]"
                      />
                    )}
                    <span className="relative">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs font-medium text-ink-2 tabular-nums">
            Showing {filteredSolutions.length} of {solutions.length} domains •
            Select a card for details
          </p>
        </div>

        {/* Clean, Scannable 3-Column Grid */}
        <motion.div
          key={activeCategory}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06 } },
          }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {filteredSolutions.map((solution, index) => (
            <SolutionCard
              key={solution.id}
              solution={solution}
              flip={index % 2 === 1}
              onSelect={setSelectedSolution}
            />
          ))}
        </motion.div>
      </div>

      {/* Progressive Disclosure Detail Modal */}
      <AnimatePresence>
        {selectedSolution && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedSolution(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/35 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="solution-dialog-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="petal-card relative max-h-[90svh] w-full max-w-2xl overflow-y-auto border border-line bg-paper shadow-[0_32px_90px_-30px_rgb(33_26_66/0.4)]"
            >
              {/* Modal Image Banner */}
              <div className="relative h-44 overflow-hidden bg-mist sm:h-52">
                <img
                  src={selectedSolution.image}
                  alt={selectedSolution.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/25 to-transparent" />

                <button
                  type="button"
                  onClick={() => setSelectedSolution(null)}
                  aria-label="Close solution details"
                  className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[14px_4px] bg-paper/92 text-ink shadow-xs backdrop-blur-sm transition-colors hover:bg-primary-soft"
                >
                  <X size={18} />
                </button>

                <span className="absolute bottom-4 left-6 rounded-[10px_3px] bg-paper/92 px-3 py-1 text-xs font-bold text-primary-dark tabular-nums shadow-xs">
                  Domain {selectedSolution.index}
                </span>
              </div>

              <div className="p-6 pt-4 sm:p-9 sm:pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span className="text-xs font-semibold tracking-[0.14em] text-azure uppercase">
                    {selectedSolution.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${readinessStyles[selectedSolution.readiness].badge}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${readinessStyles[selectedSolution.readiness].dot}`}
                    />
                    {selectedSolution.readiness}
                  </span>
                </div>

                <h2
                  id="solution-dialog-title"
                  className="title mt-3 text-[clamp(1.5rem,2.6vw,2.15rem)] leading-[1.18] text-ink"
                >
                  {selectedSolution.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-base">
                  {selectedSolution.description}
                </p>

                {/* Target Users */}
                <div className="mt-5 flex items-start gap-2.5 text-xs text-ink-2 sm:text-[13px]">
                  <Users
                    size={15}
                    strokeWidth={2}
                    className="mt-0.5 shrink-0 text-primary-dark"
                  />
                  <span>
                    <strong className="font-semibold text-ink">
                      Target Users:
                    </strong>{" "}
                    {selectedSolution.targetUsers}
                  </span>
                </div>

                {/* Key Capabilities */}
                <div className="mt-6 rounded-[18px_5px] border border-line/80 bg-mist/65 p-5">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-primary-dark uppercase">
                    Key Capabilities
                  </p>
                  <ul className="mt-3.5 space-y-2.5">
                    {selectedSolution.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm leading-snug text-ink"
                      >
                        <CheckCircle2
                          size={16}
                          strokeWidth={2}
                          className="mt-0.5 shrink-0 text-[#2c6b48]"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Regulatory Scope */}
                <div className="mt-5 flex items-start gap-2.5 rounded-[14px_4px] border border-warning/40 bg-warning-soft px-4 py-3 text-xs leading-relaxed text-ink">
                  <ShieldAlert
                    size={16}
                    strokeWidth={2}
                    className="mt-0.5 shrink-0 text-[#8a5d17]"
                  />
                  <p>
                    <strong className="font-semibold text-[#8a5d17]">
                      Regulatory Scope:
                    </strong>{" "}
                    {selectedSolution.regulatoryScope}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedSolution(null)}
                    className="cursor-pointer text-xs font-semibold text-ink-2 transition-colors hover:text-ink"
                  >
                    Close Preview
                  </button>
                  <a href="/contact" className="btn btn-night">
                    <span>Request Solution Brief &amp; Assessment</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default SolutionsGrid;
