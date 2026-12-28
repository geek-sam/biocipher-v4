import { insights } from "../../../data/dataConfig";
import { Scan } from "../../common/Reveal";

const CategoryIcon = ({ category }: { category: string }) => {
  const common =
    "h-[18px] w-[18px] fill-none stroke-current stroke-[1.8] stroke-linecap-round stroke-linejoin-round";

  if (category === "Technology Selection") {
    return (
      <svg viewBox="0 0 24 24" className={common}>
        <rect x="3" y="3" width="18" height="15" rx="2" />
        <path d="M8 21h8M12 18v3M8 10l3 3 5-5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={common}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="m12 12 7-7M15 5h4v4" />
    </svg>
  );
};

interface InsightCardProps {
  insight: (typeof insights)[number];
  flip: boolean;
}

const InsightCard = ({ insight, flip }: InsightCardProps) => {
  return (
    <a
      href={`/insights/${insight.slug}`}
      className={`group relative isolate block aspect-[0.78] min-h-[380px] overflow-hidden bg-mist text-ink ${flip ? "petal-flip md:mt-20" : "petal"}`}
    >
      {/* Background Image */}
      <img
        src={insight.image}
        alt={insight.title}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-white from-22% via-white/80 via-45% to-white/10 to-75%" />

      {/* Category Badge */}
      <div className="absolute top-8 right-8 left-8 md:left-12">
        <span className="inline-flex items-center gap-3 text-base w-fit rounded-[14px_4px] bg-white/85 py-1 pr-4 pl-1 font-medium text-ink">
          <span className="flex h-10 w-10 items-center justify-center rounded-[14px_4px] bg-white text-night">
            <CategoryIcon category={insight.category} />
          </span>

          {insight.category}
        </span>
      </div>

      {/* Card Content */}
      <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
        <p className="mb-3 text-[15px] text-ink-2">
          {insight.date}
        </p>

        <h3 className="title max-w-[17em] text-[clamp(1.5rem,2.1vw,2.1rem)]">
          {insight.title}
        </h3>

        {/* Hover Indicator */}
        <div className="mt-4 flex items-center gap-2 overflow-hidden">
          <span className="text-base font-semibold text-azure">
            Read insight
          </span>

          <span className="text-lg text-azure transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
            ↗
          </span>
        </div>
      </div>
    </a>
  );
};

const InsightsSection = () => {
  return (
    <section id="insights" className="under-sheet w-full pt-28 text-ink md:pt-40">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.9fr] lg:gap-14">
        {/* LEFT CONTENT */}
        <div className="flex flex-col items-start gap-9 lg:sticky lg:top-32 lg:self-start">
          <div>
            <Scan className="display">
              Insights.
            </Scan>

            <p className="lede mt-6 max-w-[24em] text-ink-2">
              Lessons, frameworks, and honest
              <br className="hidden lg:block" />
              takes on what it actually takes to grow.
            </p>
          </div>

          {/* View All Button */}
          <a
            href="/insights"
            className="btn btn-night"
          >
            View All
            <span className="h-2 w-2 rounded-full bg-sky" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* INSIGHT CARDS */}
          {insights.map((insight, index) => (
            <InsightCard
              key={insight.id}
              insight={insight}
              flip={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default InsightsSection;
