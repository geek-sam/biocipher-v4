import React from "react";

const AboutHero: React.FC = () => {
  return (
    <section className="relative flex min-h-[max(100svh,680px)] w-full flex-col justify-end overflow-hidden bg-paper text-ink">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/hero-flower-light.jpg')] bg-cover bg-[40%_50%] md:left-[22%] md:[mask-image:linear-gradient(90deg,transparent_2%,#000_45%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/35 to-transparent md:bg-gradient-to-r md:via-white/20" />

      {/* Hero Content */}
      <div className="under-sheet shell relative z-10 pt-32">
        <h1 className="font-title text-[clamp(2.4rem,6.3vw,7.5rem)] leading-[1.02] tracking-[-0.045em] [font-stretch:125%]">
          <span className="hero-line font-light">We help good companies </span>
          <span className="hero-line font-bold">become great ones.</span>
        </h1>

        <div className="hero-after mt-9 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div>
            <p className="max-w-[580px] text-lg leading-normal text-ink-2 md:text-[22px]">
              The companies that shape industries
              <br className="hidden sm:block" />{" "}
              aren't the ones with the most resources.
              <br className="hidden sm:block" />{" "}
              They're the ones with the clearest strategy.
            </p>

            {/* Trusted By */}
            <div className="mt-9 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[
                  "photo-1500648767791-00dcc994a43e",
                  "photo-1506794778202-cad84cf45f1d",
                  "photo-1507003211169-0a1dd7228f2d",
                  "photo-1534528741775-53994a69daeb",
                  "photo-1508214751196-bcfd4ca60f91",
                ].map((photo, index) => (
                  <img
                    key={index}
                    src={`https://images.unsplash.com/${photo}?w=100`}
                    alt=""
                    className="h-11 w-11 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="mb-1.5 flex gap-1">
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <span key={dot} className="h-2 w-2 rounded-full bg-amethyst" />
                  ))}
                </div>
                <p className="text-sm text-ink-2">Trusted by 50+ companies</p>
              </div>
            </div>
          </div>

          {/* Branding */}
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e6e2f3] text-amethyst">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3.5 16.5 8 12 12l4.5 4L12 20.5 7.5 16 12 12 7.5 8 12 3.5Z" />
              </svg>
            </span>
            <span className="title text-[26px]">
              BioCipher<sup className="text-[11px]">™</sup>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
