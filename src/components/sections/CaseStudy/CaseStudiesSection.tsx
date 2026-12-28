// import React from "react";
import { ArrowUpRight } from "lucide-react";

type Client = {
  name: string;
  className: string;
};

type CaseStudy = {
  id: number;
  brand: string;
  brandLogo?: string;
  date: string;
  title: string;
  image: string;
  imageAlt: string;
  stats: {
    value: string;
    label: string;
  }[];
};

const clients: Client[] = [
  { name: "MILANO", className: "font-light tracking-[0.15em]" },
  { name: "OSLO.", className: "font-black tracking-[0.1em]" },
  { name: "SAVANNAH", className: "font-black tracking-tight" },
  { name: "Theo", className: "font-serif italic tracking-wider" },
  { name: "venice.", className: "font-serif font-bold" },
  { name: "●●● Lightspeed", className: "font-bold tracking-tight" },
  { name: "✳ Sitemark", className: "font-bold tracking-tight" },
  { name: "✳ Hamilton", className: "font-light tracking-tight" },
  { name: "◉", className: "font-bold" },
];

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    brand: "Lightspeed",
    date: "March 12, 2026",
    title:
      "How Lightspeed tripled revenue in 18 months by rebuilding their sales engine from the ground up.",
    image: "/lightspeed.png",
    imageAlt: "Lightspeed campaign visual",
    stats: [
      {
        value: "3.1x",
        label: "Revenue growth in 18 months",
      },
      {
        value: "34%",
        label: "Close rate (from 12%)",
      },
    ],
  },
  {
    id: 2,
    brand: "Hamilton",
    date: "March 5, 2026",
    title:
      "How Hamilton broke their referral ceiling and grew from $6M to $15.6M in a year.",
    image: "/hamilton.png",
    imageAlt: "Hamilton campaign visual",
    stats: [
      {
        value: "2.6x",
        label: "Revenue in 12 months",
      },
      {
        value: "41%",
        label: "Revenue from new channels",
      },
    ],
  },
  {
    id: 3,
    brand: "Sitemark",
    date: "February 21, 2026",
    title:
      "How Sitemark broke through an $18M plateau and grew 47% in six months.",
    image: "/team-hiring.png",
    imageAlt: "Sitemark campaign visual",
    stats: [
      {
        value: "47%",
        label: "Revenue growth in 6 months",
      },
      {
        value: "2.4x",
        label: "Pipeline velocity increase",
      },
    ],
  },
  {
    id: 4,
    brand: "Venice",
    date: "February 10, 2026",
    title:
      "How Venice transformed its customer experience and unlocked sustainable growth.",
    image: "/venice.png",
    imageAlt: "Venice campaign visual",
    stats: [
      {
        value: "58%",
        label: "Increase in conversions",
      },
      {
        value: "3.2x",
        label: "Customer acquisition growth",
      },
    ],
  },
];

// Logo Marquee
const LogoMarquee = () => {
  return (
    <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="logo-marquee flex w-max items-center hover:[animation-play-state:paused]">
        {[0, 1, 2].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center gap-14 pr-14 md:gap-24 md:pr-24"
            aria-hidden={group !== 0}
          >
            {clients.map((client, index) => (
              <div
                key={`${group}-${index}`}
                className={`whitespace-nowrap text-2xl text-ink md:text-[32px] ${client.className}`}
              >
                {client.name}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

// Individual Case Study Card
const CaseStudyCard = ({
  study,
  flip,
}: {
  study: CaseStudy;
  flip: boolean;
}) => {
  return (
    <article className={flip ? "md:mt-28" : ""}>
      {/* Image */}
      <div
        className={`group relative aspect-[4/3.3] overflow-hidden bg-mist ${flip ? "petal-flip" : "petal"}`}
      >
        <img
          src={study.image}
          alt={study.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(56%_34%_at_50%_50%,rgb(255_255_255/0.92)_20%,rgb(255_255_255/0.55)_55%,transparent)] transition-opacity duration-500 group-hover:opacity-85" />

        {/* Brand Name */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="title text-center text-[clamp(2rem,3.4vw,3.5rem)] text-ink">
            {study.brand === "Lightspeed" && "●●● "}
            {study.brand === "Sitemark" && "✳ "}
            {study.brand === "Hamilton" && "✳ "}
            {study.brand}
          </span>
        </div>
      </div>

      {/* Description */}
      <div className="pt-8">
        <span className="text-base text-ink-2">{study.date}</span>
        <h3 className="title mt-2 max-w-[22em] text-[clamp(1.35rem,2vw,2rem)]">
          {study.title}
        </h3>
      </div>

      {/* Statistics */}
      <div className="mt-7 grid grid-cols-2 gap-6 border-t border-line pt-6">
        {study.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col">
            <span className="font-title text-[clamp(2.5rem,4.4vw,4.5rem)] leading-none font-semibold tracking-[-0.055em] [font-stretch:112%]">
              {stat.value}
            </span>
            <span className="mt-3 text-base leading-snug text-ink-2">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <a
        href={`/case-studies/${study.brand.toLowerCase()}`}
        className="btn btn-night group mt-8"
      >
        View Case Study
        <ArrowUpRight
          size={19}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    </article>
  );
};

// Main Section
const CaseStudies = () => {
  return (
    <section className="under-sheet overflow-hidden bg-mist pt-28 text-ink md:pt-40">
      <div className="shell">
        {/* Trusted By */}
        <div className="max-w-[1000px]">
          <h2 className="title text-[clamp(1.6rem,3vw,3rem)]">
            Trusted by more than 50 companies,
            <span>
              {" "}
              from ambitious startups to major enterprises.
            </span>
          </h2>
        </div>

        {/* Logo Marquee */}
        <LogoMarquee />

        {/* Case Study Grid */}
        <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-20 md:mt-28 md:grid-cols-2 lg:gap-x-16">
          {caseStudies.map((study, index) => (
            <CaseStudyCard
              key={study.id}
              study={study}
              flip={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
