import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Filter,
  ShieldAlert,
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
  wide?: boolean;
}> = ({ solution, flip, wide = false }) => {
  const readiness = readinessStyles[solution.readiness];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex h-full flex-col overflow-hidden border border-line/80 bg-paper shadow-[0_20px_52px_-36px_rgb(87_74_142/0.24)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-steel hover:shadow-[0_28px_64px_-32px_rgb(87_74_142/0.32)] ${
        flip ? "petal-card-flip" : "petal-card"
      } ${wide ? "md:col-span-2 md:grid md:grid-cols-[0.85fr_1.15fr]" : ""}`}
    >
      {/* Visual Header */}
      <div
        className={`relative overflow-hidden bg-mist ${
          wide ? "h-48 md:h-full" : "h-44 sm:h-48"
        }`}
      >
        <img
          src={solution.image}
          alt={solution.imageAlt}
          className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div
          className={`absolute inset-0 ${
            wide
              ? "bg-gradient-to-t from-white via-white/20 to-transparent md:bg-gradient-to-r md:from-transparent md:via-white/15 md:to-white"
              : "bg-gradient-to-t from-white via-white/25 to-transparent"
          }`}
        />
        <span
          aria-hidden="true"
          className="absolute top-4 left-5 rounded-[10px_3px] bg-paper/90 px-2.5 py-1 text-xs font-bold text-primary-dark tabular-nums shadow-xs backdrop-blur-sm"
        >
          {solution.index}
        </span>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <span className="text-[11px] font-semibold tracking-[0.14em] text-azure uppercase">
              {solution.category}
            </span>

            <span
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${readiness.badge}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${readiness.dot}`} />
              {solution.readiness}
            </span>
          </div>

          <h2 className="title mt-3.5 text-[clamp(1.35rem,2vw,1.7rem)] leading-[1.2] text-ink">
            {solution.title}
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-ink-2">
            <span className="font-semibold text-ink/80">Target Users:</span>{" "}
            {solution.targetUsers}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-ink-2 sm:text-[15px]">
            {solution.description}
          </p>

          <ul className="mt-5 space-y-2.5">
            {solution.capabilities.map((cap) => (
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

          {/* Regulatory Scope Callout */}
          <div className="mt-6 flex items-start gap-2.5 rounded-[14px_4px] border border-warning/40 bg-warning-soft px-4 py-3 text-xs leading-relaxed text-ink">
            <ShieldAlert
              size={15}
              strokeWidth={2}
              className="mt-0.5 shrink-0 text-[#8a5d17]"
            />
            <p>
              <strong className="font-semibold text-[#8a5d17]">
                Regulatory Scope:
              </strong>{" "}
              {solution.regulatoryScope}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-line/80 pt-5">
          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-azure transition-colors hover:text-primary-dark"
          >
            <span>Request Solution Brief &amp; Integration Assessment</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

const SolutionsGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"All" | SolutionCategory>(
    "All",
  );

  const filteredSolutions =
    activeCategory === "All"
      ? solutions
      : solutions.filter((item) => item.category === activeCategory);

  return (
    <section
      aria-label="Solution domains"
      className="sheet under-sheet bg-mist text-ink"
    >
      <div className="shell pt-14 md:pt-20">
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
            Showing {filteredSolutions.length} of {solutions.length} domains
          </p>
        </div>

        {/* 2-Column Responsive Solutions Grid (last card spans full row when odd on "All") */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredSolutions.map((solution, index) => {
              const isOddLast =
                filteredSolutions.length % 2 === 1 &&
                index === filteredSolutions.length - 1;
              return (
                <SolutionCard
                  key={solution.id}
                  solution={solution}
                  flip={index % 2 === 1}
                  wide={isOddLast}
                />
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default SolutionsGrid;
