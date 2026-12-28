import React, { lazy, Suspense, type RefObject } from "react";

// If the 3D chunk cannot load, the still mark takes its place.
const ButterflyScene = lazy(() =>
  import("./ButterflyScene").catch(() => ({
    default: ({
      className,
    }: {
      progress?: RefObject<number>;
      align?: "right" | "left";
      showHelix?: boolean;
      className?: string;
    }) => <div data-plain="true" className={`butterfly ${className ?? ""}`} />,
  })),
);

const heroStatement = "Every Living System Holds a Code. BioCipher Decodes It.";

const HeroSection: React.FC<{ progress: RefObject<number> }> = ({
  progress,
}) => {
  return (
    <section
      data-hero
      className="absolute inset-0 z-10 h-full w-full overflow-hidden bg-paper text-ink"
    >
      {/* Soft wash of the wing colours behind the butterfly */}
      <div
        data-hero-visual
        className="absolute inset-0 bg-[radial-gradient(60%_70%_at_84%_18%,#dff1fc_0%,transparent_70%),radial-gradient(50%_60%_at_70%_96%,#ece5f5_0%,transparent_70%)]"
      />
      <Suspense fallback={null}>
        <ButterflyScene
          progress={progress}
          className="absolute inset-0 opacity-0 transition-opacity duration-1000"
        />
      </Suspense>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-white from-55% to-transparent lg:hidden" />
      <div data-hero-veil className="absolute inset-0 bg-white opacity-0" />

      {/* Initial Hero Content */}
      <div
        data-hero-content
        className="absolute inset-0 z-10 flex flex-col justify-end pt-24 pb-8 md:pb-12 lg:justify-center lg:pt-28 lg:pb-10"
      >
        <div className="shell">
          <h1 className="font-title text-[clamp(2.1rem,10.4vw,4rem)] leading-[1.02] tracking-[-0.045em] [font-stretch:125%] md:text-[clamp(3rem,8vw,5rem)] lg:w-[50%] lg:text-[min(5.4vw,10.4vh,6.5rem)]">
            <span className="hero-line font-regular">Decoding Pathogens.</span>
            <span className="hero-line font-medium">Advancing Healthcare.</span>
          </h1>

          <div className="hero-after mt-6 grid gap-7 md:mt-9 lg:mt-8 lg:gap-8">
            <div>
              <p className="max-w-[640px] text-[15px] leading-[1.55] text-ink-2 md:text-lg lg:max-w-[min(560px,44vw)]">
                BioCipher.ai transforms biological and clinical data into
                actionable intelligence for infectious disease detection,
                antimicrobial resistance (AMR) surveillance, precision care, and
                next-generation therapeutic discovery.
              </p>

              {/* CTA Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3 md:mt-8">
                <a href="#services" className="btn btn-night">
                  Explore Our Platform
                  <span className="h-2 w-2 rounded-full bg-sky" />
                </a>
                <a href="/contact" className="btn btn-ghost">
                  Become a Partner <span>→</span>
                </a>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-4 lg:pb-1">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((item) => (
                  <img
                    key={item}
                    src={`/trust/avatar-${item}.png`}
                    alt=""
                    className="h-10 w-10 rounded-full border-2 border-white bg-mist object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="mb-1.5 flex gap-1">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <span
                      key={item}
                      className="h-2 w-2 rounded-full bg-amethyst"
                    />
                  ))}
                </div>
                <p className="max-w-[210px] text-[13px] leading-snug text-ink-2">
                  Trusted by 50+ research and healthcare partners
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final Hero Statement */}
      <div
        data-hero-statement
        className="pointer-events-none absolute inset-0 z-20 flex text-center items-center opacity-0"
      >
        <h2 className="shell font-title text-[clamp(2.4rem,4.8vw,5.6rem)] leading-[1.02] font-medium tracking-[-0.045em] [font-stretch:125%]">
          {heroStatement.split(" ").map((word, index) => (
            <span
              key={`${word}-${index}`}
              data-hero-word
              className="mr-[0.22em] inline-block"
            >
              {word}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
};

export default HeroSection;
