import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Scan, Unfold } from "../../common/Reveal";

gsap.registerPlugin(ScrollTrigger);

const logos = ["um", "MILANO", "oslo.", "SAVANNAH", "Lightspeed", "Sitemark"];

const stats = [
  {
    value: 2019,
    suffix: "",
    label: "Year we",
    subLabel: "were founded",
  },
  {
    value: 140,
    suffix: "+",
    label: "Engagements",
    subLabel: "completed",
  },
  {
    value: 92,
    suffix: "%",
    label: "Client",
    subLabel: "retention rate",
  },
];

const FounderSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Counter animation on initial load
      counterRefs.current.forEach((counter, index) => {
        if (!counter) return;

        const target = stats[index].value;
        const counterObject = { value: 0 };

        gsap.to(counterObject, {
          value: target,
          duration: 2,
          ease: "power2.out",
          delay: index * 0.15,
          scrollTrigger: { trigger: counter, start: "top 90%", once: true },
          onUpdate: () => {
            counter.textContent = Math.round(counterObject.value).toString();
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden pt-28 text-ink md:pt-40"
    >
      <div className="shell">
        <Scan className="display">
          <span className="block">Built by operators,</span>
          <span className="block">for operators.</span>
        </Scan>

        {/* Founder portrait and letter */}
        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Unfold className="h-[440px] md:h-[640px] lg:h-auto lg:min-h-[720px]">
            <img
              src="/about/founder.png"
              alt="Koraline Spencer, founder of BioCipher"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </Unfold>

          <div className="flex min-w-0 flex-col justify-center">
            <span
              aria-hidden="true"
              className="wing-text h-16 w-fit font-title text-[9rem] leading-[0.8] font-bold"
            >
              ”
            </span>
            <h3 className="title mt-4 max-w-[17em] text-[clamp(1.6rem,2.7vw,2.75rem)]">
              I spent fifteen years inside the companies we now advise.
            </h3>

            <div className="mt-8 max-w-[36em] space-y-5 text-base leading-[1.7] text-ink-2 md:text-lg">
              <p>
                Operating partner at a growth equity firm, COO of a
                venture-backed SaaS company. And everywhere I went, I saw the
                same thing: smart teams with real potential stalling in the gap
                between strategy and execution.
              </p>

              <p>
                The consultants came and went. Beautiful decks, no
                follow-through. Internal teams had the context but not the
                frameworks. So I built BioCipher to be the thing I always wished
                existed: a partner that stays until the numbers actually move.
              </p>
            </div>

            <p className="mt-7 text-base font-semibold">
              Koraline Spencer, Founder
            </p>

            {/* Company Logo Marquee */}
            <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
              <div className="logo-marquee flex w-max items-center">
                {[...logos, ...logos].map((logo, index) => (
                  <span
                    key={`${logo}-${index}`}
                    className={`pr-14 text-xl font-bold whitespace-nowrap ${
                      index % logos.length === 0 ? "italic" : ""
                    }`}
                  >
                    {logo}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Team images, offset like two wings */}
        <div className="mt-16 grid grid-cols-1 gap-5 md:mt-28 md:grid-cols-[1.35fr_1fr] md:gap-8">
          <Unfold className="h-[300px] md:h-[560px]">
            <img
              src="/about/about-1.png"
              alt="BioCipher team collaborating"
              className="h-full w-full object-cover"
            />
          </Unfold>
          <Unfold className="h-[300px] md:mt-28 md:h-[560px]">
            <img
              src="/about/about-2.png"
              alt="BioCipher team working together"
              className="h-full w-full object-cover"
            />
          </Unfold>
        </div>

        {/* Statistics */}
        <div className="mt-20 grid grid-cols-1 gap-10 sm:grid-cols-3 md:mt-28">
          {stats.map((stat, index) => (
            <div key={stat.label}>
              <div className="font-title text-[clamp(3.5rem,7.4vw,7.5rem)] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap tabular-nums [font-stretch:112%]">
                <span
                  ref={(el) => {
                    counterRefs.current[index] = el;
                  }}
                >
                  0
                </span>
                {stat.suffix}
              </div>

              <div className="mt-4 text-lg leading-snug text-ink-2">
                <p>{stat.label}</p>
                <p>{stat.subLabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Animation */}
      <style>{`
        .logo-marquee {
          animation: founder-marquee 22s linear infinite;
        }

        .logo-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes founder-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .logo-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default FounderSection;
