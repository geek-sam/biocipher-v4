import React from "react";
import type { Service } from "../../data/dataConfig";

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <article className="petal grid h-full grid-cols-1 overflow-hidden bg-mist shadow-[0_-18px_60px_-40px_rgb(33_26_66/0.7)] lg:grid-cols-[1.08fr_1fr]">
      {/* LEFT CONTENT */}
      <div className="flex min-h-0 flex-col px-7 pt-12 pb-8 md:px-14 md:pt-14 md:pb-12">
        {/* Category and Number */}
        <div className="flex items-baseline justify-between gap-4 text-base font-medium">
          <span className="text-azure">{service.category}</span>
          <span className="text-ink-2 tabular-nums">{service.number}</span>
        </div>

        <h3 className="title mt-5 max-w-[15em] !text-[clamp(1.75rem,2.9vw,3rem)] !leading-[1.06] !tracking-[-0.035em] text-ink">
          {service.title}
        </h3>
        <p className="mt-5 max-w-[34em] text-base leading-relaxed text-ink-2 md:text-[17px]">
          {service.description}
        </p>

        {/* Offerings */}
        <div className="mt-auto pt-9">
          <h4 className="text-[15px] font-semibold text-ink">What we offer</h4>
          <ul className="mt-3 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
            {service.offerings.map((offering) => (
              <li
                key={offering}
                className="border-b border-line py-3 text-[15px] leading-snug text-ink"
              >
                {offering}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="p-3 pt-0 lg:pt-3 lg:pl-0">
        <div className="petal group relative h-full min-h-[440px] overflow-hidden bg-mist lg:min-h-0">
          <img
            src={service.image}
            alt={service.category}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mist from-25% via-mist/80 via-50% to-transparent to-80%" />

          {/* Testimonial */}
          <div className="absolute inset-x-0 bottom-0 p-7 text-ink md:p-9">
            <div className="mb-4 flex gap-1.5">
              {[1, 2, 3, 4, 5].map((dot) => (
                <span key={dot} className="h-2 w-2 rounded-full bg-amethyst" />
              ))}
            </div>
            <p className="max-w-[27em] text-[17px] leading-[1.45] font-medium text-pretty md:text-lg">
              "{service.testimonial}"
            </p>
            <div className="mt-5 flex items-center gap-3">
              <img
                src={service.avatar}
                alt={service.author}
                loading="lazy"
                className="h-11 w-11 rounded-[14px_4px] object-cover"
              />
              <div>
                <p className="text-[15px] font-semibold">{service.author}</p>
                <p className="text-sm text-ink-2">{service.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ServiceCard;
