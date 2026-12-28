import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Activity,
  FlaskConical,
  Globe2,
  Microscope,
  TrendingUp,
} from "lucide-react";
import { value, type Values } from "../../../data/dataConfig";

const audienceIcons = [Activity, FlaskConical, Globe2, Microscope, TrendingUp];

const ease = [0.22, 1, 0.36, 1] as const;

interface ValuesSectionProps {
  data?: Values[];
}

export default function ValuesSection({ data = value }: ValuesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      const activationPoint = window.innerHeight * 0.4;

      let currentIndex = 0;
      let closestDistance = Infinity;

      data.forEach((_, index) => {
        const element = document.getElementById(`audience-card-${index}`);

        if (!element) return;

        const rect = element.getBoundingClientRect();

        // Check whether the activation point is inside this card.
        if (rect.top <= activationPoint && rect.bottom > activationPoint) {
          currentIndex = index;
          closestDistance = 0;
          return;
        }

        // Fallback: find the closest card to the activation point.
        const distance = Math.min(
          Math.abs(rect.top - activationPoint),
          Math.abs(rect.bottom - activationPoint),
        );

        if (closestDistance > 0 && distance < closestDistance) {
          closestDistance = distance;
          currentIndex = index;
        }
      });

      setActiveIndex((previous) =>
        previous !== currentIndex ? currentIndex : previous,
      );

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSection);
        ticking = true;
      }
    };

    updateActiveSection();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [data]);

  const scrollToCard = (index: number) => {
    // Immediately highlight the clicked navigation.
    setActiveIndex(index);

    const element = document.getElementById(`audience-card-${index}`);

    if (!element) return;

    const top = element.getBoundingClientRect().top + window.scrollY - 120;

    window.scrollTo({
      top,
      behavior: shouldReduceMotion ? "instant" : "smooth",
    });
  };

  if (!data?.length) return null;

  return (
    <section
      id="value-architecture"
      className="
    relative w-full min-w-0 max-w-full
    overflow-x-clip
    bg-background
    py-16 sm:py-24 lg:py-36
  "
    >
      <div className="mx-auto w-full min-w-0 max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* SECTION INTRO */}
        <div className="mb-16">
          {/* <div className="mb-5 flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#11998e]">
              Tailored Value Architecture
            </span>
          </div> */}

          <div
            className="
  mb-10 sm:mb-12 lg:mb-16
  grid min-w-0
  grid-cols-1
  items-start lg:items-end
  gap-4 sm:gap-6
  lg:grid-cols-[1.35fr_0.65fr]
"
          >
            <h2
              className="
    min-w-0 max-w-[850px]
    font-title font-medium
    text-3xl leading-[1.13]
    tracking-[-0.035em]
    text-text-primary
    sm:text-4xl
    lg:text-[52px]
  "
            >
              Built for the people shaping the future of infectious disease
              intelligence.
            </h2>

            <p
              className="
    min-w-0 max-w-[390px]
    text-sm leading-6
    text-text-secondary
    sm:text-[15px] sm:leading-7
    lg:justify-self-end
  "
            >
              One intelligence architecture. Five distinct ecosystems.
              Meaningful decisions at every level.
            </p>
          </div>
        </div>

        {/* STICKY NAVIGATION + SCROLLING CARDS */}
        <div
          className="
  grid w-full min-w-0
  grid-cols-1
  items-start
  gap-5 sm:gap-8
  lg:grid-cols-[260px_minmax(0,1fr)]
  lg:gap-12
"
        >
          {/* LEFT STICKY NAVIGATION */}
          <aside
            className="
  sticky top-0 z-30
  -mx-4 w-auto min-w-0
  border-b border-border
  bg-background/95
  px-4 py-3
  backdrop-blur-xl

  sm:-mx-8 sm:px-8

  lg:sticky lg:top-28
  lg:mx-0 lg:w-full
  lg:border-0 lg:bg-transparent
  lg:px-0 lg:py-0
  lg:backdrop-blur-none
"
          >
            <p
              className="
    mb-4 hidden
    font-mono text-[10px]
    font-medium uppercase
    tracking-[0.16em]
    text-text-tertiary
    lg:block
  "
            >
              Explore by audience
            </p>

            <nav
              aria-label="Explore audience solutions"
              className="
      flex w-full min-w-0 max-w-full
      items-center gap-2
      overflow-x-auto overflow-y-hidden
      scrollbar-none
      lg:flex-col lg:items-stretch
      lg:gap-2 lg:overflow-visible
    "
            >
              {data.map((item, index) => {
                const Icon = audienceIcons[index] ?? Activity;
                const isActive = activeIndex === index;

                return (
                  <button
                    key={item.tag}
                    type="button"
                    onClick={() => scrollToCard(index)}
                    aria-current={isActive ? "location" : undefined}
                    className={`
            group relative flex
            w-max min-w-max shrink-0
            items-center gap-2.5
            rounded-lg px-3.5 py-2.5
            text-left
            transition-all duration-300

            ${
              isActive
                ? "bg-primary-soft text-text-primary"
                : "text-text-tertiary hover:bg-primary-soft"
            }

            lg:w-full lg:min-w-0
            lg:shrink lg:gap-3
            lg:px-3 lg:py-3
          `}
                  >
                    <span
                      className={`
            shrink-0 font-mono text-[10px]
            ${isActive ? "text-primary" : "text-text-tertiary"}
          `}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className="
            whitespace-nowrap
            text-[11px] font-semibold
            sm:text-[12px]
            lg:whitespace-normal
            lg:text-[13px] lg:leading-5
          "
                    >
                      {item.tag}
                    </span>

                    <Icon
                      size={15}
                      className={`
              hidden shrink-0 lg:block
              ${isActive ? "text-primary-dark" : "text-text-tertiary"}
            `}
                    />

                    {isActive && (
                      <motion.span
                        layoutId="active-audience"
                        className="
                absolute bottom-0 left-3 right-3
                h-[2px] rounded-full bg-primary

                lg:bottom-2 lg:left-3
                lg:right-auto lg:top-2
                lg:h-auto lg:w-[2px]
              "
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 32,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* RIGHT SCROLLING CONTENT */}
          <div
            className="
  flex w-full min-w-0
  flex-col gap-5
  sm:gap-6 lg:gap-8
"
          >
            {data.map((item, index) => {
              const Icon = audienceIcons[index] ?? Activity;

              return (
                <motion.article
                  key={item.tag}
                  id={`audience-card-${index}`}
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 35,
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  transition={{
                    duration: 0.7,
                    ease,
                  }}
                  className="
  w-full min-w-0 max-w-full
  scroll-mt-24 lg:scroll-mt-28
  overflow-hidden
  rounded-2xl sm:rounded-[22px]
  border border-border
  bg-surface
"
                >
                  <div
                    className="
  grid w-full min-w-0
  grid-cols-1
  lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]
"
                  >
                    {/* VALUE PROPOSITION */}
                    <div
                      className="
  flex min-w-0
  flex-col justify-between
  p-5 sm:p-8 lg:p-11
"
                    >
                      <div>
                        <div className="mb-7 flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-primary">
                            <Icon size={17} strokeWidth={1.6} />
                          </div>

                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                            {item.tag}
                          </span>
                        </div>

                        <span className="mb-4 block font-mono text-[11px] text-accent-dark">
                          {String(index + 1).padStart(2, "0")} /{" "}
                          {String(data.length).padStart(2, "0")}
                        </span>

                        <h3
                          className="
  mb-4
  w-full min-w-0
  font-title font-medium
  text-[25px] leading-[1.2]
  tracking-[-0.035em]
  text-text-primary
  sm:text-[34px]
  lg:text-[39px]
"
                        >
                          {item.title}
                        </h3>

                        <p
                          className="
  w-full min-w-0
  text-[13px] leading-[1.85]
  text-text-secondary
  sm:text-[15px] sm:leading-[1.9]
"
                        >
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-9 lg:mt-12">
                        <a
                          href="#contact"
                          className="
    group inline-flex
    w-fit max-w-full
    min-h-[48px]
    items-center justify-center
    gap-3 rounded-lg
    bg-primary
    px-4 py-3
    text-xs font-semibold
    leading-5 text-white
    transition-all duration-300
    hover:bg-primary-dark
    sm:px-5 sm:text-[13px]
  "
                        >
                          <span className="min-w-0 whitespace-normal">
                            {item.CTA}
                          </span>

                          <ArrowUpRight size={17} className="shrink-0" />
                        </a>
                      </div>
                    </div>

                    {/* OUTCOMES */}
                    <div
                      className="
  flex min-w-0
  flex-col justify-center
  border-t border-border
  bg-white/65
  p-5 sm:p-8
  lg:border-l lg:border-t-0
  lg:p-8 xl:p-10
"
                    >
                      <div className="mb-7 flex items-center justify-between gap-3">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                          Key institutional outcomes
                        </span>

                        <span className="font-mono text-[10px] text-text-tertiary">
                          0{index + 1}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {item.outcome.map((outcome, outcomeIndex) => (
                          <motion.div
                            key={outcomeIndex}
                            initial={
                              shouldReduceMotion
                                ? false
                                : {
                                    opacity: 0,
                                    x: 15,
                                  }
                            }
                            whileInView={{
                              opacity: 1,
                              x: 0,
                            }}
                            viewport={{
                              once: true,
                              amount: 0.3,
                            }}
                            transition={{
                              duration: 0.45,
                              delay: outcomeIndex * 0.1,
                              ease,
                            }}
                            className="
  group flex min-w-0
  items-start gap-3
  rounded-xl border border-transparent
  p-2 sm:gap-4 sm:p-3
  transition-all duration-300
  hover:border-border hover:bg-surface
"
                          >
                            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-dark transition-colors group-hover:bg-primary-light group-hover:text-white">
                              <Check size={14} strokeWidth={2} />
                            </div>

                            <p className="pt-0.5 text-[13px] leading-[1.8] text-text-secondary sm:text-[14px]">
                              {outcome}
                            </p>
                          </motion.div>
                        ))}
                      </div>

                      <div className="mt-9 border-t border-border pt-5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-text-secondary">
                            Intelligence. Precision. Impact.
                          </span>

                          <div className="flex gap-1">
                            {data.map((_, dotIndex) => (
                              <span
                                key={dotIndex}
                                className={`h-1 w-4 rounded-full ${
                                  dotIndex === index
                                    ? "bg-primary"
                                    : "bg-border"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* SECTION FOOTER */}
        <div className="mt-10 flex items-center justify-between border-t border-[#e9eae6] pt-5">
          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#a0a7ad]">
            Biological Data Intelligence
          </span>

          <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#a0a7ad]">
            Built for impact
          </span>
        </div>
      </div>
    </section>
  );
}
