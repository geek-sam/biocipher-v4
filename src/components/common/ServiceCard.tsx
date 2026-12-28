import React from "react";
import type { Service } from "../../data/dataConfig";

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <article className="petal grid h-full grid-cols-1 grid-rows-[auto_minmax(0,1fr)] overflow-hidden bg-mist shadow-[0_-18px_60px_-40px_rgb(192_132_252/0.6)] lg:grid-cols-[1.08fr_1fr] lg:grid-rows-1">
      {/* LEFT CONTENT */}
      <div className="flex min-h-0 flex-col px-5 pt-6 pb-4 sm:px-8 sm:pt-8 sm:pb-5 lg:px-11 lg:pt-10 lg:pb-8">
        {/* Category and Number */}
        <div className="flex items-baseline justify-between gap-4 text-xs font-medium sm:text-sm lg:text-[15px]">
          <span className="text-azure">{service.category}</span>
          <span className="text-ink-2 tabular-nums">{service.number}</span>
        </div>

        <h3 className="title mt-2 max-w-[16em] !text-[clamp(1.25rem,2.4vw,2.35rem)] !leading-[1.08] !tracking-[-0.03em] text-ink lg:mt-3.5">
          {service.title}
        </h3>
        <p className="mt-2 max-w-[36em] text-[13px] leading-snug text-ink-2 sm:text-sm sm:leading-relaxed lg:mt-3.5 lg:text-[15px]">
          {service.description}
        </p>

        {/* Offerings */}
        <div className="mt-auto pt-4 lg:pt-6">
          <h4 className="text-xs font-semibold text-ink sm:text-[13px] lg:text-[14px]">
            What we offer
          </h4>
          <ul className="mt-2 grid grid-cols-2 gap-x-3 border-t border-line sm:gap-x-6 lg:mt-2.5 lg:gap-x-7">
            {service.offerings.map((offering) => (
              <li
                key={offering}
                className="border-b border-line py-1.5 text-[11.5px] leading-tight text-ink sm:py-2 sm:text-[13px] lg:py-2.5 lg:text-[14px]"
              >
                {offering}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="min-h-0 p-2.5 pt-0 sm:p-3 sm:pt-0 lg:pt-3 lg:pl-0">
        <div className="petal group relative h-full min-h-0 overflow-hidden bg-mist">
          <img
            src={service.image}
            alt={service.category}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-mist from-25% via-mist/80 via-50% to-transparent to-80%" />

          {/* Testimonial */}
          <div className="absolute inset-x-0 bottom-0 p-4 text-ink sm:p-6 lg:p-7">
            <div className="mb-2 flex gap-1.5 sm:mb-3">
              {[1, 2, 3, 4, 5].map((dot) => (
                <span key={dot} className="h-2 w-2 rounded-full bg-amethyst" />
              ))}
            </div>
            <p className="max-w-[27em] text-[13px] leading-snug font-medium text-pretty sm:text-[15px] sm:leading-[1.4] lg:text-base">
              "{service.testimonial}"
            </p>
            <div className="mt-2.5 flex items-center gap-2.5 sm:mt-3.5 sm:gap-3">
              <img
                src={service.avatar}
                alt={service.author}
                loading="lazy"
                className="h-8 w-8 rounded-[10px_3px] object-cover sm:h-10 sm:w-10 sm:rounded-[14px_4px]"
              />
              <div>
                <p className="text-[13px] leading-tight font-semibold sm:text-sm">
                  {service.author}
                </p>
                <p className="text-[11.5px] leading-tight text-ink-2 sm:text-[13px]">
                  {service.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ServiceCard;
