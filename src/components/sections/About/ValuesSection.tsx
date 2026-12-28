import { Scan } from "../../common/Reveal";
import {
  LayoutGrid,
  Target,
  ChartNoAxesCombined,
  Handshake,
  Sparkles,
} from "lucide-react";

const values = [
  {
    icon: LayoutGrid,
    title: "Clarity over complexity",
    description:
      "Simple strategies executed well beat complex ones gathering dust.",
  },
  {
    icon: Target,
    title: "Speed over perfection",
    description:
      "The fastest learner wins. We'd rather test in two weeks than plan for two months.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Outcomes over outputs",
    description:
      "We don't measure success in deliverables. We measure it in revenue.",
  },
  {
    icon: Handshake,
    title: "Partnership over dependency",
    description: "We build your capability, not a retainer relationship.",
  },
];

const ValuesSection = () => {
  return (
    <section className="under-sheet w-full pt-28 text-ink md:pt-44">
      <div className="shell">
        <Scan className="display">What we value.</Scan>

        {/* Values */}
        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className={`group flex min-h-[260px] flex-col justify-between p-8 text-ink transition-[background-color,border-radius] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:min-h-[340px] ${
                  index % 2
                    ? "petal-flip bg-[#e6e0f2] hover:rounded-[var(--petal)_8px]"
                    : "petal bg-[#d9ecf9] hover:rounded-[8px_var(--petal)]"
                }`}
              >
                <Icon
                  size={40}
                  strokeWidth={1.4}
                  className={`text-amethyst ${index % 2 ? "" : "ml-4"}`}
                />

                <div>
                  <h3 className="title text-[22px]">{value.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-ink-2">
                    {value.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Philosophy */}
        <div className="mt-24 grid grid-cols-1 gap-8 md:mt-36 md:grid-cols-[1fr_2.4fr]">
          <div>
            <span className="inline-flex items-center gap-2.5 text-lg font-semibold">
              <Sparkles size={22} strokeWidth={1.6} className="text-azure" />
              Philosophy
            </span>
          </div>

          <div>
            <Scan as="h3" className="title text-[clamp(1.6rem,3.3vw,3.4rem)] !leading-[1.12] !tracking-[-0.035em]">
              We don't believe in perfect plans.
              <br className="hidden sm:block" />{" "}
              We believe in clear thinking, rapid
              <br className="hidden sm:block" />{" "}
              learning, and disciplined iteration.
            </Scan>

            <p className="lede mt-8 max-w-[34em] text-ink-2">
              The best strategies evolve as you learn more about your market.
              Our job is to help you build both the initial thesis and the
              capability to refine it continuously.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;
