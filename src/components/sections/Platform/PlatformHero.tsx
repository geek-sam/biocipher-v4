import React from "react";
import { ArrowDownRight } from "lucide-react";
import PageHead from "../../common/PageHead";
import EditorialHeroTitle from "../../common/EditorialHeroTitle";
import {
  categoryStyles,
  type PlatformCategory,
} from "../../../data/platformData";

const legendItems: PlatformCategory[] = [
  "Commercial Today",
  "Enterprise Scaling",
  "R&D & Co-Development",
];

const PlatformHero: React.FC = () => {
  const scrollToExplorer = () => {
    document
      .getElementById("architecture-explorer")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section aria-label="Platform overview">
      <PageHead fade>
        <p className="text-xs font-semibold tracking-[0.16em] text-azure uppercase sm:text-sm">
          The BioCipher.ai Intelligence Platform
        </p>

        <EditorialHeroTitle
          lines={[
            { text: "End-to-End", tone: "muted" },
            { text: "Biological Data-", tone: "muted" },
            { text: "To-Intelligence", tone: "strong" },
            { text: "Architecture.", tone: "strong" },
          ]}
        />

        <p className="lede mt-6 max-w-[44em] text-ink-2">
          Explore how BioCipher.ai connects biological samples, molecular
          genomics, AI/ML computation, clinical workflows, population
          surveillance, and therapeutic discovery within one modular ecosystem.
        </p>

        <div className="hero-after mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            {legendItems.map((category) => {
              const style = categoryStyles[category];
              return (
                <span
                  key={category}
                  className={`inline-flex items-center gap-2 rounded-[14px_4px] border px-3.5 py-2 text-xs font-medium sm:text-[13px] ${style.badgeBg} ${style.badgeText} ${style.badgeBorder}`}
                >
                  <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                  {category}
                </span>
              );
            })}
          </div>

          <button
            type="button"
            onClick={scrollToExplorer}
            className="btn btn-night w-fit shrink-0"
          >
            Explore Architecture
            <ArrowDownRight size={18} strokeWidth={2} />
          </button>
        </div>
      </PageHead>
    </section>
  );
};

export default PlatformHero;
