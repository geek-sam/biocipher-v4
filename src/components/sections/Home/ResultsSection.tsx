import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  {
    id: 1,
    value: 2.4,
    suffix: "x",
    decimals: 1,
    description: (
      <>
        Clinical research <br /> projects supported.
      </>
    ),
    icon: "revenue",
  },
  {
    id: 2,
    value: 40,
    suffix: "%",
    decimals: 0,
    description: (
      <>
        Research professionals <br />
        and clinical experts.
      </>
    ),
    icon: "customer",
  },
  {
    id: 3,
    value: 90,
    suffix: "%",
    decimals: 0,
    description: (
      <>
        Commitment to quality and <br /> regulatory compliance.
      </>
    ),
    icon: "retention",
  },
  {
    id: 4,
    value: 12,
    suffix: "+",
    decimals: 0,
    description: (
      <>
        Clinical research sites and <br /> institutional partnerships.
      </>
    ),
    icon: "growth",
  },
];

const MetricIcon = ({ type }: { type: string }) => {
  const common =
    "h-[19px] w-[19px] fill-none stroke-current stroke-[1.6] stroke-linecap-round stroke-linejoin-round";

  const icons: Record<string, React.ReactNode> = {
    revenue: (
      <svg viewBox="0 0 24 24" className={common}>
        <path d="M12 3v18M17 7.5c-.7-1-2-1.5-3.8-1.5-2.1 0-3.5 1-3.5 2.5 0 4 7.3 1.5 7.3 5.5 0 1.7-1.6 3-4 3-1.8 0-3.3-.6-4.2-1.8" />
        <path d="M20 12h-4" />
      </svg>
    ),
    customer: (
      <svg viewBox="0 0 24 24" className={common}>
        <circle cx="10" cy="8" r="4" />
        <path d="M3 20c.5-3.5 3-5.5 7-5.5 2 0 3.5.5 4.6 1.5" />
        <path d="m16 16 2 2 4-5" />
      </svg>
    ),
    retention: (
      <svg viewBox="0 0 24 24" className={common}>
        <path d="M3 9h4l3 3 3-2 4 3 4-3" />
        <path d="m3 9 3-3h4l4 3 3-2 4 2" />
        <path d="m7 14 3 3 2-1 2 2 2-2" />
      </svg>
    ),
    growth: (
      <svg viewBox="0 0 24 24" className={common}>
        <path d="M12 3 5 7v4c0 5 3 8 7 10 4-2 7-5 7-10V7l-7-4Z" />
        <path d="M12 8v7M9.5 10h5" />
      </svg>
    ),
  };

  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f4e9] text-[#333]">
      {icons[type]}
    </div>
  );
};

const ResultsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray<HTMLElement>(".metric-counter");

      counters.forEach((counter) => {
        const target = Number(counter.dataset.value);
        const decimals = Number(counter.dataset.decimals || 0);

        const counterObject = { value: 0 };

        gsap.to(counterObject, {
          value: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            counter.textContent = counterObject.value.toFixed(decimals);
          },
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="results-section w-full text-[#252525]">
      {/* METRICS */}
      <div className="border-y border-[#eaeae5]">
        <div className="mx-auto grid max-w-[1490px] grid-cols-2 md:grid-cols-4">
          {metrics.map((metric) => (
            <article
              key={metric.id}
              className="relative flex min-h-[205px] flex-col justify-between border-b border-l border-[#eaeae5] px-6 py-7 last:border-r-0 even:border-r-0 md:min-h-[250px] md:border-b-0 md:px-7 md:py-8 md:even:border-r md:last:border-r-0 lg:px-8"
            >
              {/* Icon */}
              <div className="flex justify-end">
                <MetricIcon type={metric.icon} />
              </div>

              {/* Number */}
              <div className="flex items-start gap-1">
                <span
                  className="metric-counter text-[clamp(43px,4vw,64px)] font-medium leading-none tracking-[-0.075em]"
                  data-value={metric.value}
                  data-decimals={metric.decimals}
                >
                  0
                </span>

                <span className="mt-0.5 text-[clamp(23px,2vw,32px)] font-medium leading-none tracking-[-0.06em] text-[#ac7fb9]">
                  {metric.suffix}
                </span>
              </div>

              {/* Description */}
              <p className="text-[12px] leading-[1.55] text-[#666] md:text-[13px]">
                {metric.description}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* FOUNDER CTA */}
      <div className="mx-auto grid max-w-[1490px] grid-cols-1 items-center gap-10 px-6 py-20 md:grid-cols-[0.85fr_1.5fr_0.9fr] md:gap-8 md:px-8 md:py-24 lg:gap-12 lg:px-10">
        {/* Brand */}
        <div className="flex flex-col items-start">
          <a
            href="/"
            className="flex items-center gap-1.5"
            aria-label="BioCipher home"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ac7fb9] text-white">
              <span className="text-sm">✿</span>
            </span>

            <span className="text-[21px] font-semibold tracking-tight">
              BioCipher<span className="text-[10px] align-top">™</span>
            </span>
          </a>

          <p className="mt-5 max-w-[230px] text-[12px] leading-[1.6] text-[#666]">
            We're committed to advancing medical research through scientific
            expertise, meaningful collaboration, and innovative clinical
            solutions.
          </p>
        </div>

        {/* Founder Message */}
        <div>
          <h2 className="text-[clamp(23px,2.4vw,32px)] font-normal leading-[1.2] tracking-[-0.055em] text-[#686868]">
            We believe better research leads to better possibilities.{" "}
            <span className="font-medium text-[#252525]">
              Let's explore what's possible for your next clinical research
              journey.
            </span>
          </h2>

          {/* Founder Profile */}
          <div className="mt-7 flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[#ac7fb9]">
              <img
                src="/team/koraline.png"
                alt="Koraline Spencer"
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <p className="text-[13px] font-medium">Koraline Spencer</p>
              <p className="mt-1 text-[12px] text-[#777]">Founder & CEO</p>
            </div>
          </div>
        </div>

        {/* Book a Call CTA */}
        <div className="flex md:justify-end">
          <a
            href="#contact"
            className="group flex min-h-[58px] w-full items-center justify-center rounded-full bg-[#242424] px-8 text-[14px] font-medium text-white transition-all duration-500 ease-out hover:bg-[#ac7fb9] hover:text-white hover:shadow-[0_8px_25px_rgba(89,191,155,0.2)] md:max-w-[310px]"
          >
            Book a call
          </a>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
