import React from "react";
import { Scan } from "../../common/Reveal";

const benefits = [
  {
    title: "API-First & Hardware-Agnostic",
    description:
      "Cloud-native architecture engineered to ingest evolving sequencing platforms and biological AI models without vendor lock-in.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[17px] w-[17px]"
      >
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M8 15h8M9 12l2-2 2 2 2-3" />
        <path d="M9 3h6" />
      </svg>
    ),
  },
  {
    title: "DPDP, ABDM & GDPR Ready",
    description:
      "Consent-first ingestion, automated de-identification, and sovereign data residency engineered for India and global healthcare systems.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[17px] w-[17px]"
      >
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <path d="M9 15l6-6M9 9h.01M15 15h.01" />
      </svg>
    ),
  },
  {
    title: "Strict Clinical & R&D Demarcation",
    description:
      "Clear separation between Research Use Only (RUO) analytics, clinician-assisted decision support, and regulated diagnostic claims.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[17px] w-[17px]"
      >
        <path d="M4 13v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="12" width="4" height="7" rx="2" />
        <rect x="17" y="12" width="4" height="7" rx="2" />
        <path d="M17 19a4 4 0 0 1-4 2h-2" />
      </svg>
    ),
  },
];

const OperatingBenefits: React.FC = () => {
  return (
    <section className="under-sheet w-full pt-28 text-ink md:pt-44">
      <div className="shell">
        {/* SECTION HEADING */}
        <Scan className="display max-w-[15em]">
          Built for <span>flexibility and trust,</span>
          <br className="hidden sm:block" />{" "}
          <span>from raw data to regulated clarity.</span>
        </Scan>

        {/* BENEFITS */}
        <div className="mt-14 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-3 md:gap-8 lg:gap-14">
          {benefits.map((benefit) => (
            <article key={benefit.title}>
              <div className="petal-sm flex h-20 w-20 items-center justify-center bg-gradient-to-br from-sky to-[#a99be6] text-night [&_svg]:h-9 [&_svg]:w-9">
                {benefit.icon}
              </div>
              <p className="mt-7 max-w-[27em] text-base leading-relaxed text-ink-2 md:text-[17px]">
                <strong className="title mb-3 block text-[22px] text-ink">
                  {benefit.title}
                </strong>{" "}
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OperatingBenefits;
