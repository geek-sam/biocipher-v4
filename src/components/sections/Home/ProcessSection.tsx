import { useState } from "react";
import OperatingBenefits from "./OperatingBenefits";
import StageStrand from "./StageStrand";
import { Scan } from "../../common/Reveal";

interface Process {
  number: string;
  phase: string;
  title: string;
  description: string;
  icon: string;
  points: string[];
}

const processes: Process[] = [
  {
    number: "01",
    phase: "Stage 01",
    title: "Biological Samples",
    description:
      "Standardized pre-analytical intake, chain-of-custody tracking, consent verification, and laboratory quality gating.",
    icon: "◎",
    points: ["ISO-aligned SOPs", "LIMS Native"],
  },
  {
    number: "02",
    phase: "Stage 02",
    title: "Molecular & Genomic Data",
    description:
      "Targeted molecular assays, Whole-Genome Sequencing (WGS), and shotgun metagenomics across short- and long-read platforms.",
    icon: "♧",
    points: ["WGS & Metagenomics", "Multi-Platform"],
  },
  {
    number: "03",
    phase: "Stage 03",
    title: "Biological Intelligence",
    description:
      "Automated taxonomic profiling, virulence factor annotation, AMR gene/mutation calling, and knowledge graph integration.",
    icon: "⌁",
    points: ["Knowledge Graph", "Curated AMR Markers"],
  },
  {
    number: "04",
    phase: "Stage 04",
    title: "Clinical Intelligence",
    description:
      "Clinician-facing decision support synthesis, antimicrobial stewardship analytics, and structured report interpretation.",
    icon: "↗",
    points: ["HL7 FHIR / ABDM", "Clinician-in-the-Loop"],
  },
  {
    number: "05",
    phase: "Stage 05",
    title: "Population Intelligence",
    description:
      "Genomic epidemiology, transmission cluster detection, spatiotemporal AMR trend modeling, and early-warning analytics.",
    icon: "↗",
    points: ["Federated Surveillance", "Outbreak Sign..."],
  },
  {
    number: "06",
    phase: "Stage 06",
    title: "Therapeutic Innovation",
    description:
      "Computational phage-host matching, receptor-binding protein analysis, and AI-assisted antimicrobial target prioritization.",
    icon: "↗",
    points: ["Phage-Host AI", "Target Discovery"],
  },
];

const ProcessSection = () => {
  // "from" is the stage the marker sets out from when a card opens
  const [{ activeIndex, from }, setOpen] = useState({
    activeIndex: 0,
    from: -1,
  });
  const setActiveIndex = (index: number) =>
    setOpen((open) =>
      open.activeIndex === index
        ? open
        : { activeIndex: index, from: open.activeIndex },
    );
  const [mobileIndex, setMobileIndex] = useState(0);

  return (
    <section className="w-full overflow-hidden pt-28 text-ink md:pt-44">
      <div className="shell">
        {/* SECTION INTRODUCTION */}
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
          <Scan className="display">
            Biological-to-Therapeutic
            <br />
            <span>Intelligence Architecture</span>
          </Scan>

          <p className="lede text-ink-2">
            Six connected stages that take a biological sample through genomic
            analysis and clinical and population insight to therapeutic
            discovery.
          </p>
        </div>

        {/* DESKTOP INTERACTIVE CARDS */}
        <div className="mt-16 hidden h-[clamp(420px,56vh,560px)] w-full gap-2 md:flex lg:mt-20">
          {processes.map((process, index) => {
            const isActive = activeIndex === index;

            return (
              <article
                key={process.number}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                tabIndex={0}
                aria-expanded={isActive}
                data-active={isActive}
                className={`stage relative min-w-0 cursor-pointer overflow-hidden ${
                  isActive
                    ? "petal bg-mist text-ink shadow-[0_24px_60px_-38px_rgb(192_132_252/0.5)]"
                    : "rounded-[28px_6px] bg-[#dbe5f1] text-ink hover:bg-[#c3cfe2]"
                }`}
              >
                {/* COLLAPSED */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-between py-8 transition-opacity duration-300 ${isActive ? "opacity-0" : "opacity-100 delay-200"}`}
                  aria-hidden={isActive}
                >
                  <span className="text-lg font-semibold tabular-nums">
                    {isActive ? "" : process.number}
                  </span>
                  <span className="rotate-180 text-[17px] font-semibold whitespace-nowrap [writing-mode:vertical-rl]">
                    {isActive ? "" : process.title}
                  </span>
                </div>

                {/* EXPANDED: fixed width so the text never reflows mid-motion */}
                <div
                  className={`absolute inset-y-0 left-0 w-[clamp(360px,44vw,720px)] transition-opacity duration-500 ${
                    isActive ? "opacity-100 delay-300" : "opacity-0"
                  }`}
                >
                  <StageStrand
                    stage={index}
                    from={isActive ? from : index}
                    running={isActive}
                  />
                  <div className="absolute inset-0 flex flex-col p-10 pl-12 lg:p-14">
                    <span className="text-lg font-medium text-azure">
                      {isActive ? process.phase : ""}
                    </span>
                    <div className="mt-auto">
                      <h3 className="title text-[clamp(1.75rem,2.7vw,2.75rem)] !tracking-[-0.035em]">
                        {process.title}
                      </h3>
                      <p className="mt-4 max-w-[34em] text-base leading-relaxed text-ink-2 md:text-[17px]">
                        {process.description}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {process.points.map((point) => (
                          <span
                            key={point}
                            className="rounded-[12px_3px] bg-paper px-4 py-2 text-sm font-medium text-ink"
                          >
                            {point}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* MOBILE CAROUSEL */}
        <div className="mt-12 md:hidden">
          <div
            className="process-mobile-carousel flex snap-x snap-mandatory gap-3 overflow-x-auto pb-5"
            onScroll={(event) => {
              const container = event.currentTarget;
              const card = container.querySelector<HTMLElement>(
                ".process-mobile-card",
              );

              if (!card) return;

              const cardWidth = card.offsetWidth + 12;
              const index = Math.round(container.scrollLeft / cardWidth);

              setMobileIndex(
                Math.min(Math.max(index, 0), processes.length - 1),
              );
            }}
          >
            {processes.map((process, index) => (
              <article
                key={process.number}
                className="process-mobile-card petal relative flex min-h-[460px] w-[88%] shrink-0 snap-start flex-col overflow-hidden bg-paper p-7 pt-9 pl-9 text-ink"
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <span className="text-base font-medium text-azure">
                    {process.phase}
                  </span>

                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5, 6].map((dot) => (
                      <span
                        key={dot}
                        className={`h-2 w-2 rounded-full ${
                          dot === index + 1 ? "bg-ring" : "bg-line"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="mt-auto">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="text-2xl text-ink-2">{process.icon}</span>

                    <h3 className="title text-2xl">{process.title}</h3>
                  </div>

                  <p className="text-base leading-relaxed text-ink-2">
                    {process.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {process.points.map((point) => (
                      <span
                        key={point}
                        className="rounded-[12px_3px] bg-mist px-3.5 py-2 text-sm font-medium text-ink"
                      >
                        {point}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CAROUSEL INDICATORS */}
          <div className="mt-5 flex items-center justify-between">
            <span className="text-sm font-medium text-ink-2 tabular-nums">
              {String(mobileIndex + 1).padStart(2, "0")} /{" "}
              {String(processes.length).padStart(2, "0")}
            </span>

            <div className="flex gap-2">
              {processes.map((process, index) => (
                <button
                  key={process.number}
                  aria-label={`Go to ${process.phase}`}
                  onClick={() => {
                    const container = document.querySelector(
                      ".process-mobile-carousel",
                    );

                    const card = container?.querySelectorAll(
                      ".process-mobile-card",
                    )[index];

                    card?.scrollIntoView({
                      behavior: "smooth",
                      block: "nearest",
                      inline: "start",
                    });

                    setMobileIndex(index);
                  }}
                  className={`relative h-2 rounded-full transition-all after:absolute after:-inset-x-1 after:-inset-y-4 duration-300 ${
                    mobileIndex === index
                      ? "w-8 bg-amethyst"
                      : "w-3 bg-[#b3bfd6]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* <HowWeWorkSection
        videoSrc="/how-we-work.mp4"
        poster="/images/office-work-poster.png"
      /> */}

      <OperatingBenefits />
    </section>
  );
};

export default ProcessSection;
