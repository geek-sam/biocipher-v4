import React, { useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import PageHead from "../components/common/PageHead";
import EditorialHeroTitle from "../components/common/EditorialHeroTitle";

type InsightCategory =
  | "AMR Surveillance"
  | "Pathogen Genomics"
  | "Biological AI"
  | "Precision Medicine"
  | "Phage Therapeutics";

interface InsightBrief {
  id: number;
  category: InsightCategory;
  quarter: string;
  format: string;
  readTime: string;
  title: string;
  summary: string;
  keyPoints: string[];
}

const categories: ("All" | InsightCategory)[] = [
  "All",
  "AMR Surveillance",
  "Pathogen Genomics",
  "Biological AI",
  "Precision Medicine",
  "Phage Therapeutics",
];

const categoryBadgeStyles: Record<InsightCategory, string> = {
  "AMR Surveillance": "bg-accent-soft text-azure border-azure/20",
  "Pathogen Genomics": "bg-primary-soft text-primary-dark border-primary/20",
  "Biological AI": "bg-warning-soft text-[#8a5d17] border-warning/35",
  "Precision Medicine": "bg-success-soft text-[#2c6b48] border-[#6ba985]/30",
  "Phage Therapeutics": "bg-[#f3ebf6] text-plum border-plum/20",
};

const briefs: InsightBrief[] = [
  {
    id: 1,
    category: "AMR Surveillance",
    quarter: "Q4 2026",
    format: "Intelligence Brief",
    readTime: "6 min read",
    title:
      "Closing the Lab-to-Clinic Latency Gap in Multidrug-Resistant Gram-Negative Infections",
    summary:
      "An architectural analysis of how integrating rapid genomic AMR markers with hospital stewardship workflows can reduce empirical therapy mismatches in ICU settings.",
    keyPoints: [
      "Maps the delay points between specimen accessioning, sequencing turnaround, and bedside antibiotic adjustment.",
      "Outlines HL7 FHIR R4 handoffs that embed resistance determinant alerts directly inside clinician review queues.",
      "Highlights how unit-level baseline tracking supports faster antimicrobial stewardship decisions.",
    ],
  },
  {
    id: 2,
    category: "Pathogen Genomics",
    quarter: "Q4 2026",
    format: "Technical Perspective",
    readTime: "8 min read",
    title:
      "Designing Platform-Agnostic Microbial Genomics Pipelines for Global Scalability",
    summary:
      "Why decoupling bioinformatics and knowledge graphs from single sequencing hardware vendors is essential for long-term institutional resilience.",
    keyPoints: [
      "Separates raw read ingestion adapters from downstream assembly, annotation, and AMR calling workflows.",
      "Supports short- and long-read platforms under version-locked, reproducible container execution.",
      "Preserves longitudinal comparability across multi-site laboratory networks upgrading instruments over time.",
    ],
  },
  {
    id: 3,
    category: "Phage Therapeutics",
    quarter: "Q3 2026",
    format: "R&D Whitepaper Summary",
    readTime: "7 min read",
    title:
      "Computational Phage-Host Matching: Moving Beyond Empirical Plaque Assays",
    summary:
      "Exploring how structural protein modeling and bacterial surface receptor genomics can narrow candidate bacteriophage libraries for MDR pathogens.",
    keyPoints: [
      "Uses receptor-binding protein analysis to prioritize phage candidates before wet-lab screening.",
      "Pairs longitudinal MDR pathogen isolates with curated bacteriophage genomic libraries.",
      "Operates as Research Use Only (RUO) discovery feeding regulated preclinical partner validation.",
    ],
  },
  {
    id: 4,
    category: "Biological AI",
    quarter: "Q3 2026",
    format: "Governance Brief",
    readTime: "5 min read",
    title:
      "Privacy-Preserving Federated Surveillance Under India’s DPDP Act and EU GDPR",
    summary:
      "A practical framework for multi-hospital AMR intelligence that preserves institutional data sovereignty and patient privacy.",
    keyPoints: [
      "Keeps raw patient-identifiable records inside originating hospital and laboratory boundaries.",
      "Aggregates de-identified genomic epidemiology signals for regional outbreak visibility.",
      "Aligns consent-led workflows with both India’s DPDP Act principles and EU GDPR safeguards.",
    ],
  },
  {
    id: 5,
    category: "Precision Medicine",
    quarter: "Q2 2026",
    format: "Clinical Perspective",
    readTime: "6 min read",
    title:
      "From Static Annual Antibiograms to Dynamic, Pathogen-Aware Clinical Intelligence",
    summary:
      "How continuous microbiology data ingestion transforms static hospital PDFs into real-time decision-support assets for infectious disease teams.",
    keyPoints: [
      "Replaces once-a-year retrospective summaries with continuously refreshed resistance indices.",
      "Connects phenotypic susceptibility trends with emerging genotypic resistance markers.",
      "Retains clinician-in-the-loop interpretation across every stewardship recommendation.",
    ],
  },
];

const BriefCard: React.FC<{
  brief: InsightBrief;
  flip: boolean;
  onOpen: (brief: InsightBrief) => void;
}> = ({ brief, flip, onOpen }) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex h-full flex-col justify-between border border-line/80 bg-paper p-7 shadow-[0_20px_50px_-34px_rgb(87_74_142/0.22)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-steel hover:shadow-[0_28px_60px_-32px_rgb(87_74_142/0.32)] sm:p-8 ${
        flip ? "petal-card-flip" : "petal-card"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center rounded-[12px_4px] border px-3 py-1 text-[11px] font-semibold tracking-[0.08em] uppercase ${categoryBadgeStyles[brief.category]}`}
          >
            {brief.category}
          </span>
          <span className="shrink-0 text-xs font-medium text-ink-2 tabular-nums">
            {brief.quarter}
          </span>
        </div>

        <p className="mt-5 text-xs font-medium text-ink-2">
          {brief.format} • {brief.readTime}
        </p>

        <h2 className="title mt-2.5 text-[1.3rem] leading-[1.22] text-ink sm:text-[1.4rem]">
          {brief.title}
        </h2>

        <p className="mt-3.5 text-sm leading-relaxed text-ink-2">
          {brief.summary}
        </p>
      </div>

      <div className="mt-7 border-t border-line/80 pt-5">
        <button
          type="button"
          onClick={() => onOpen(brief)}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-azure transition-colors hover:text-primary-dark"
        >
          <span>Read Structured Brief</span>
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </motion.article>
  );
};

const Insights: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"All" | InsightCategory>(
    "All",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrief, setSelectedBrief] = useState<InsightBrief | null>(null);

  const filteredBriefs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return briefs.filter((brief) => {
      const matchesCategory =
        activeCategory === "All" || brief.category === activeCategory;
      const matchesQuery =
        !query ||
        brief.title.toLowerCase().includes(query) ||
        brief.summary.toLowerCase().includes(query) ||
        brief.category.toLowerCase().includes(query) ||
        brief.format.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <MotionConfig reducedMotion="user">
      <main className="text-ink">
        <PageHead fade>
          <header>
            <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase sm:text-sm">
              Scientific Knowledge Hub
            </p>

            <EditorialHeroTitle
              lines={[
                { text: "Research,", tone: "muted" },
                { text: "Technical", tone: "muted" },
                { text: "Perspectives &", tone: "strong" },
                { text: "Intelligence Briefs.", tone: "strong" },
              ]}
            />

            <p className="lede mt-6 max-w-[44em] text-ink-2">
              Original scientific perspectives from the BioCipher.ai team on
              antimicrobial resistance, microbial genomics, privacy-preserving
              surveillance, and computational therapeutic discovery.
            </p>
          </header>
        </PageHead>

        <section
          aria-label="Scientific briefs and technical perspectives"
          className="sheet bg-mist"
        >
          <div className="shell pt-14 pb-24 md:pt-20 md:pb-32">
            {/* Filter & Search Bar */}
            <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Filter insights by topic"
                className="process-mobile-carousel -mx-1 flex max-w-full items-center gap-2 overflow-x-auto px-1 py-1"
              >
                {categories.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(category)}
                      className={`relative flex min-h-11 shrink-0 cursor-pointer items-center gap-2 px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
                        active
                          ? "text-white"
                          : "rounded-[18px_5px] border border-line bg-paper text-ink-2 hover:border-steel hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="insights-active-filter"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-[18px_5px] bg-primary shadow-[0_12px_28px_-14px_rgb(87_74_142/0.5)]"
                        />
                      )}
                      {active && (
                        <span className="relative h-1.5 w-1.5 rounded-full bg-sky" />
                      )}
                      <span className="relative">{category}</span>
                    </button>
                  );
                })}
              </div>

              <label className="flex min-h-11 shrink-0 items-center gap-2.5 border-b border-ink/30 px-1 transition-colors focus-within:border-azure sm:w-56">
                <Search size={16} className="shrink-0 text-ink-2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search briefs..."
                  aria-label="Search briefs"
                  className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-2"
                />
              </label>
            </div>

            {/* Briefs Grid */}
            {filteredBriefs.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {filteredBriefs.map((brief, index) => (
                    <BriefCard
                      key={brief.id}
                      brief={brief}
                      flip={index % 2 === 1}
                      onOpen={setSelectedBrief}
                    />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="petal-card border border-line bg-paper p-12 text-center">
                <p className="title text-xl text-ink">
                  No briefs match your current filter.
                </p>
                <p className="mt-2 text-sm text-ink-2">
                  Try clearing your search or selecting another topic.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                  className="btn btn-night mt-6"
                >
                  Show all briefs
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Structured Brief Reader Modal */}
        <AnimatePresence>
          {selectedBrief && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedBrief(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/35 p-4 backdrop-blur-sm sm:p-6"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="brief-dialog-title"
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="petal-card relative max-h-[88svh] w-full max-w-2xl overflow-y-auto border border-line bg-paper p-7 shadow-[0_32px_90px_-30px_rgb(33_26_66/0.4)] sm:p-10"
              >
                <button
                  type="button"
                  onClick={() => setSelectedBrief(null)}
                  aria-label="Close brief"
                  className="absolute top-6 right-6 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[14px_4px] bg-mist text-ink transition-colors hover:bg-primary-soft"
                >
                  <X size={18} />
                </button>

                <div className="flex flex-wrap items-center gap-3 pr-12">
                  <span
                    className={`inline-flex items-center rounded-[12px_4px] border px-3 py-1 text-[11px] font-semibold tracking-[0.08em] uppercase ${categoryBadgeStyles[selectedBrief.category]}`}
                  >
                    {selectedBrief.category}
                  </span>
                  <span className="text-xs font-medium text-ink-2 tabular-nums">
                    {selectedBrief.quarter}
                  </span>
                  <span className="text-xs font-medium text-ink-2">
                    {selectedBrief.format} • {selectedBrief.readTime}
                  </span>
                </div>

                <h2
                  id="brief-dialog-title"
                  className="title mt-5 text-[clamp(1.5rem,2.6vw,2.15rem)] leading-[1.2] text-ink"
                >
                  {selectedBrief.title}
                </h2>

                <p className="mt-4 text-base leading-relaxed text-ink-2">
                  {selectedBrief.summary}
                </p>

                <div className="mt-7 rounded-[20px_6px] border border-line/80 bg-mist/70 p-6">
                  <p className="text-xs font-semibold tracking-[0.14em] text-azure uppercase">
                    Key Brief Takeaways
                  </p>
                  <ul className="mt-4 space-y-3">
                    {selectedBrief.keyPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <p className="text-xs text-ink-2">
                    Summary preview • Contact our team for the full brief.
                  </p>
                  <a href="/contact" className="btn btn-night">
                    Request Full Brief
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
};

export default Insights;
