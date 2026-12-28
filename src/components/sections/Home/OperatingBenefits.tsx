import React, { useState } from "react";
import { Scan } from "../../common/Reveal";

import apiFirstImage from "/images/api-first.png";
import complianceImage from "/images/compliance.png";
import clinicalImage from "/images/clinical-rnd.png";

const benefits = [
  {
    title: "API-First & Hardware-Agnostic",
    description:
      "Cloud-native architecture engineered to ingest evolving sequencing platforms and biological AI models without vendor lock-in.",
    image: apiFirstImage,
  },
  {
    title: "DPDP, ABDM & GDPR Ready",
    description:
      "Consent-first ingestion, automated de-identification, and sovereign data residency engineered for India and global healthcare systems.",
    image: complianceImage,
  },
  {
    title: "Strict Clinical & R&D Demarcation",
    description:
      "Clear separation between Research Use Only (RUO) analytics, clinician-assisted decision support, and regulated diagnostic claims.",
    image: clinicalImage,
  },
];

const OperatingBenefits: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="under-sheet mt-28 w-full bg-accent-light pt-24 text-ink md:pt-28">
      <div className="shell">
        {/* SECTION HEADING */}
        <Scan className="display max-w-[15em]">
          Built for <span>flexibility and trust,</span>
          <br className="hidden sm:block" />{" "}
          <span>from raw data to regulated clarity.</span>
        </Scan>

        {/* INTERACTIVE BENEFIT CARDS */}
        <div className="mt-14 flex flex-col gap-4 md:mt-20 md:h-[370px] md:flex-row md:items-stretch md:gap-3">
          {benefits.map((benefit, index) => {
            const isActive = activeIndex === index;

            return (
              <article
                key={benefit.title}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className={`
                  relative min-w-0 overflow-hidden rounded-[24px]
                  transition-[flex-grow,background-color] duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]

                  ${
                    isActive
                      ? "bg-primary text-white md:flex-[2.1]"
                      : "bg-white text-ink md:flex-1"
                  }

                  flex-1
                `}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-expanded={isActive}
                  className="
                    relative flex h-full w-full flex-col
                    items-start p-6 text-left outline-none
                    md:p-8
                  "
                >
                  {/* TEXT CONTENT */}
                  <div
                    className={`
                      relative z-10 w-full
                      transition-[max-width] duration-500 ease-out
                      ${isActive ? "md:max-w-[50%]" : "md:max-w-full"}
                    `}
                  >
                    <h3 className="title max-w-[18em] text-[22px] font-semibold leading-tight md:text-[26px]">
                      {benefit.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <div
                      className={`
                        grid transition-[grid-template-rows,opacity,margin]
                        duration-500 ease-out

                        ${
                          isActive
                            ? "mt-4 grid-rows-[1fr] opacity-100"
                            : "mt-0 grid-rows-[0fr] opacity-0"
                        }

                        max-md:!mt-4
                        max-md:!grid-rows-[1fr]
                        max-md:!opacity-100
                      `}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[28em] text-[15px] leading-[1.8] md:text-[16px]">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* PNG IMAGE */}
                  <div
                    className={`
                      relative mt-6 flex h-full w-full
                      shrink-0 items-center justify-center

                      transition-all duration-700
                      ease-[cubic-bezier(0.22,1,0.36,1)]

                      md:absolute md:mt-0
                      md:h-[280px] md:w-[280px]

                      ${
                        isActive
                          ? "md:right-6 md:top-1/2 md:-translate-y-1/2"
                          : "md:bottom-5 md:left-1/2 md:-translate-x-1/2"
                      }
                    `}
                  >
                    <img
                      src={benefit.image}
                      alt=""
                      aria-hidden="true"
                      draggable={false}
                      className="
                        h-full w-full object-contain
                        pointer-events-none select-none
                      "
                    />
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OperatingBenefits;
