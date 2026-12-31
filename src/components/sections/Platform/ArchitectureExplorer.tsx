import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  categoryStyles,
  platformStages,
  type PlatformStage,
} from "../../../data/platformData";
import { Scan } from "../../common/Reveal";

const specCards = (stage: PlatformStage) => [
  {
    label: "Inputs",
    value: stage.spec.inputs,
    icon: Database,
    highlight: false,
  },
  {
    label: "Computational Process",
    value: stage.spec.process,
    icon: Cpu,
    highlight: false,
  },
  {
    label: "Actionable Outputs",
    value: stage.spec.outputs,
    icon: Sparkles,
    highlight: false,
  },
  {
    label: "Governance & Controls",
    value: stage.spec.governance,
    icon: ShieldCheck,
    highlight: true,
  },
];

const ArchitectureExplorer: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("01");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelRef = useRef<HTMLDivElement>(null);

  const activeIndex = platformStages.findIndex((s) => s.stage === activeId);
  const resolvedIndex = activeIndex >= 0 ? activeIndex : 5;
  const activeStage = platformStages[resolvedIndex];
  const activeStyle = categoryStyles[activeStage.category];

  const prevStage =
    resolvedIndex > 0 ? platformStages[resolvedIndex - 1] : null;
  const nextStage =
    resolvedIndex < platformStages.length - 1
      ? platformStages[resolvedIndex + 1]
      : null;

  // Keep the active pill centered inside the mobile horizontal strip.
  useEffect(() => {
    const activeTab = tabRefs.current[activeId];
    if (!activeTab) return;
    if (window.matchMedia("(max-width: 1023px)").matches) {
      activeTab.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeId]);

  const handleSelectStage = (stageId: string, scrollToPanel = false) => {
    setActiveId(stageId);
    if (
      scrollToPanel &&
      panelRef.current &&
      window.matchMedia("(max-width: 1023px)").matches
    ) {
      const top =
        panelRef.current.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="architecture-explorer"
        aria-label="Biological intelligence architecture"
        className="sheet under-sheet relative bg-[#f4f1fa] text-ink"
      >
        <div className="shell pt-20 md:pt-28">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase">
                Architecture Explorer
              </p>
              <Scan
                as="h2"
                className="display mt-2.5 max-w-[16em] !text-[clamp(1.75rem,3.4vw,3.1rem)] text-ink"
              >
                Six Modular Stages, One Continuous Pipeline
              </Scan>
            </div>
            <p className="text-sm text-ink-2">
              Select a stage to inspect its specification.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-5 lg:mt-14 lg:grid-cols-[minmax(280px,0.38fr)_1fr] lg:gap-10">
            {/* Stage Selector: sticky horizontal pill rail on mobile/tablet, vertical rail on desktop */}
            <div className="sticky top-[74px] z-20 -mx-1 bg-[#f4f1fa]/92 px-1 py-2.5 backdrop-blur-md md:top-[86px] lg:static lg:mx-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
              <div
                role="tablist"
                aria-label="Architecture stages"
                className="process-mobile-carousel flex gap-2 overflow-x-auto pb-0.5 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0"
              >
                {platformStages.map((stage) => {
                  const isSelected = stage.stage === activeId;
                  const style = categoryStyles[stage.category];

                  return (
                    <button
                      key={stage.stage}
                      ref={(el) => {
                        tabRefs.current[stage.stage] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`spec-panel-${stage.stage}`}
                      onClick={() => handleSelectStage(stage.stage, true)}
                      className={`relative flex shrink-0 cursor-pointer items-center gap-2.5 px-3.5 py-2.5 text-left transition-colors lg:w-full lg:gap-3 lg:px-5 lg:py-4 ${
                        isSelected
                          ? "text-white"
                          : "rounded-[18px_5px] bg-paper/85 text-ink shadow-xs hover:bg-paper lg:bg-paper/70 lg:shadow-none"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="platform-stage-active"
                          transition={{
                            type: "spring",
                            stiffness: 340,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-[20px_5px] bg-primary shadow-[0_14px_32px_-16px_rgb(87_74_142/0.55)]"
                        />
                      )}

                      <span
                        className={`relative text-xs font-semibold tabular-nums ${
                          isSelected ? "text-white/80" : "text-ink-2"
                        }`}
                      >
                        {stage.stage}
                      </span>

                      <span className="relative text-[13px] font-medium whitespace-nowrap lg:min-w-0 lg:flex-1 lg:truncate lg:text-[15px]">
                        {stage.title}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`relative hidden h-2 w-2 shrink-0 rounded-full lg:block ${
                          isSelected ? "bg-sky" : style.dot
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Stage Specification Card */}
            <div ref={panelRef} className="min-w-0">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeStage.stage}
                  id={`spec-panel-${activeStage.stage}`}
                  role="tabpanel"
                  aria-label={`Stage ${activeStage.stage} specification`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="petal-card border border-line/70 bg-paper p-6 shadow-[0_24px_60px_-38px_rgb(87_74_142/0.25)] sm:p-9 lg:p-11"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] text-azure uppercase">
                        Stage {activeStage.stage}
                      </p>
                      <h3 className="title mt-2 text-[clamp(1.45rem,2.4vw,2.15rem)] text-ink">
                        {activeStage.specTitle}
                      </h3>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${activeStyle.badgeBg} ${activeStyle.badgeText} ${activeStyle.badgeBorder}`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${activeStyle.dot}`}
                      />
                      {activeStage.category}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {specCards(activeStage).map((card) => {
                      const Icon = card.icon;
                      return (
                        <div
                          key={card.label}
                          className={`flex flex-col rounded-[18px_5px] border p-5 ${
                            card.highlight
                              ? "border-warning/45 bg-warning-soft"
                              : "border-line/75 bg-mist/60"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[9px_3px] ${
                                card.highlight
                                  ? "bg-warning/20 text-[#8a5d17]"
                                  : "bg-primary-soft text-primary-dark"
                              }`}
                            >
                              <Icon size={15} strokeWidth={2} />
                            </span>
                            <p
                              className={`text-[11px] font-semibold tracking-[0.12em] uppercase ${
                                card.highlight ? "text-[#8a5d17]" : "text-ink-2"
                              }`}
                            >
                              {card.label}
                            </p>
                          </div>

                          <p
                            className={`mt-3 text-sm leading-relaxed ${
                              card.highlight ? "text-ink" : "text-ink-2"
                            }`}
                          >
                            {card.value}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeStage.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[10px_3px] bg-primary-soft px-3 py-1 text-xs font-medium text-primary-dark"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Mobile / Tablet Previous & Next Stage Switcher */}
                  <div className="mt-7 flex items-center justify-between gap-3 border-t border-line pt-5 lg:hidden">
                    <button
                      type="button"
                      disabled={!prevStage}
                      onClick={() =>
                        prevStage && handleSelectStage(prevStage.stage, true)
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[14px_4px] border border-line bg-mist/70 px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronLeft size={15} />
                      <span>
                        {prevStage ? `Stage ${prevStage.stage}` : "Previous"}
                      </span>
                    </button>

                    <span className="text-xs font-medium text-ink-2 tabular-nums">
                      {activeStage.stage} / 0{platformStages.length}
                    </span>

                    <button
                      type="button"
                      disabled={!nextStage}
                      onClick={() =>
                        nextStage && handleSelectStage(nextStage.stage, true)
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[14px_4px] bg-primary px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <span>
                        {nextStage ? `Stage ${nextStage.stage}` : "Next"}
                      </span>
                      <ChevronRight size={15} />
                    </button>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default ArchitectureExplorer;
