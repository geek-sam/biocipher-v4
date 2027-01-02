import {
  Building2,
  Users,
  Timer,
  ExternalLink,
  Camera,
  ArrowUpRight,
} from "lucide-react";
import PageHead from "../../common/PageHead";
import EditorialHeroTitle from "../../common/EditorialHeroTitle";

const CaseStudyHero = () => {
  return (
    <section className="text-ink">
      <PageHead>
        <EditorialHeroTitle
          lines={[
            { text: "Real", tone: "muted" },
            { text: "Case Studies.", tone: "strong" },
          ]}
        />

        <p className="lede mt-7 max-w-[26em] text-ink-2">
          The work speaks for itself. Here's
          <br className="hidden sm:block" /> what growth looks like in practice.
        </p>
      </PageHead>

      {/* Main Case Study */}
      <div className="sheet bg-mist">
        <div className="shell pt-10 md:pt-16">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-5">
            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-3 lg:gap-5">
              {/* Project Overview */}
              <div className="flex petal flex-1 flex-col justify-between bg-paper p-8 pt-12 md:p-12">
                <div>
                  <span className="text-base text-ink-2">
                    March 18, 2026
                  </span>

                  <h3 className="title mt-4 text-[clamp(1.6rem,2.5vw,2.5rem)] !leading-[1.1]">
                    How Sitemark broke through an $18M plateau and grew 47% in
                    six months.
                  </h3>
                </div>

                {/* Project Details */}
                <div className="mt-10 divide-y divide-line border-y border-line">
                  <div className="grid grid-cols-2 items-center gap-3 py-3.5">
                    <div>
                      <span className="inline-flex items-center gap-2.5 text-base text-ink-2">
                        <Building2 size={19} />
                        Industry
                      </span>
                    </div>
                    <span className="text-base font-semibold">
                      Enterprise Software
                    </span>
                  </div>

                  <div className="grid grid-cols-2 items-center gap-3 py-3.5">
                    <div>
                      <span className="inline-flex items-center gap-2.5 text-base text-ink-2">
                        <Users size={19} />
                        Company Size
                      </span>
                    </div>
                    <span className="text-base font-semibold">
                      450 Employees
                    </span>
                  </div>

                  <div className="grid grid-cols-2 items-center gap-3 py-3.5">
                    <div>
                      <span className="inline-flex items-center gap-2.5 text-base text-ink-2">
                        <Timer size={19} />
                        Timeline
                      </span>
                    </div>
                    <span className="text-base font-semibold">6 Months</span>
                  </div>
                </div>
              </div>

              {/* Statistics */}
              <div className="petal-flip grid grid-cols-2 overflow-hidden bg-[#e6e0f2] text-ink">
                {/* Stat 1 */}
                <div className="flex min-h-[250px] flex-col justify-between border-r border-ink/12 p-6 md:p-10">
                  <div className="flex">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[16px_4px] bg-white">
                      <ExternalLink size={17} />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-start gap-1">
                      <span className="font-title text-[clamp(3.25rem,6vw,6rem)] leading-none font-semibold tracking-[-0.06em] [font-stretch:112%]">
                        47
                      </span>
                      <span className="mt-1 text-2xl font-semibold text-amethyst md:text-4xl">
                        %
                      </span>
                    </div>

                    <p className="mt-4 text-base leading-snug text-ink-2">
                      Revenue growth in 6 months
                    </p>
                  </div>
                </div>

                {/* Stat 2 */}
                <div className="flex min-h-[250px] flex-col justify-between p-6 md:p-10">
                  <div className="flex">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[16px_4px] bg-white">
                      <Camera size={17} />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-start gap-1">
                      <span className="font-title text-[clamp(3.25rem,6vw,6rem)] leading-none font-semibold tracking-[-0.06em] [font-stretch:112%]">
                        2.4
                      </span>
                      <span className="mt-1 text-2xl font-semibold text-amethyst md:text-4xl">
                        x
                      </span>
                    </div>

                    <p className="mt-4 text-base leading-snug text-ink-2">
                      Pipeline velocity increase
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-3 lg:gap-5">
              {/* Services + Testimonial */}
              <div className="petal-flip grid overflow-hidden bg-[#dbe5f1] sm:grid-cols-2">
                {/* Services */}
                <div className="flex flex-col p-8 pr-10 md:p-10">
                  <span className="mb-4 text-base font-semibold">
                    Services
                  </span>

                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Growth Strategy",
                      "Revenue Operations",
                      "Pricing & Packaging",
                    ].map((service) => (
                      <span
                        key={service}
                        className="rounded-[12px_3px] bg-white px-3.5 py-2 text-sm font-medium"
                      >
                        {service}
                      </span>
                    ))}

                    <span className="flex items-center justify-center rounded-[12px_3px] bg-ink px-3 py-2 text-sm font-semibold text-white">
                      +2
                    </span>
                  </div>
                </div>

                {/* Testimonial */}
                <div className="flex flex-col border-t border-ink/15 p-8 sm:border-t-0 sm:border-l md:p-10">
                  <div className="mb-4 flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className="h-2 w-2 rounded-full bg-amethyst"
                      />
                    ))}
                  </div>

                  <p className="text-lg leading-snug font-medium">
                    "BioCipher helped us realize we had a conversion problem,
                    not a capacity problem."
                  </p>

                  <div className="mt-5 flex items-center gap-3">
                    <img
                      src="https://i.pravatar.cc/80?img=12"
                      alt="David Kim"
                      className="h-10 w-10 rounded-[14px_4px] object-cover"
                    />
                    <span className="text-base font-medium">
                      David Kim
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Hero Image */}
              <div className="petal group relative h-[320px] overflow-hidden bg-mist sm:h-[420px] lg:flex-1">
                <img
                  src="/team-hiring.png"
                  alt="Sitemark campaign visual"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Light Overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(56%_34%_at_50%_50%,rgb(255_255_255/0.92)_20%,rgb(255_255_255/0.55)_55%,transparent)]" />

                {/* Brand Logo */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-2 text-ink">
                    <span className="text-5xl font-bold">✳</span>
                    <span className="title text-4xl">
                      Sitemark
                    </span>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <a
                href="/case-studies/sitemark"
                className="btn btn-night !min-h-16 !text-lg"
              >
                View Case Study
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyHero;
