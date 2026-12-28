import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { services } from "../../../data/dataConfig";
import ServiceCard from "../../common/ServiceCard";
import { Scan } from "../../common/Reveal";

/** Each card pins, then eases back as the next one slides over it. */
function StackItem({
  index,
  progress,
  children,
}: {
  index: number;
  progress: MotionValue<number>;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const n = services.length;
  const scale = useTransform(
    progress,
    [index / n, 1],
    [1, 1 - (n - 1 - index) * 0.035],
  );
  return (
    <div className="service-pin" style={{ zIndex: index + 1 }}>
      <motion.div
        className="h-full origin-top"
        style={reduce ? undefined : { scale }}
      >
        {children}
      </motion.div>
    </div>
  );
}

const ServicesSection = () => {
  const stack = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stack,
    offset: ["start start", "end end"],
  });

  return (
    <section id="services" className="relative pt-28 text-ink md:pt-40">
      <div className="shell grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
        <Scan className="display">
          Integrated Corporate <br />
          <span> Architecture</span>
        </Scan>
        <p className="lede text-ink-2">
          Five Interconnected Strategic Pillars. One Intelligence Platform.{" "}
          More than a lab or software vendor,{" "}
          <span className="font-semibold text-ink">
            BioCipher.ai runs a unified data flywheel across five pillars -
          </span>{" "}
          with clear lines between commercial solutions and R&D.
        </p>
      </div>

      {/* STACKED SERVICE CARDS */}
      <div ref={stack} className="shell relative mt-14 md:mt-20">
        {services.map((service, index) => (
          <StackItem
            key={service.number}
            index={index}
            progress={scrollYProgress}
          >
            <ServiceCard service={service} />
          </StackItem>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
