import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface EditorialTitleLine {
  text: string;
  tone?: "muted" | "strong";
}

const DEFAULT_INDENTS = [
  "pl-0",
  "pl-5 sm:pl-[7%] md:pl-[8%]",
  "pl-10 sm:pl-[14%] md:pl-[16%]",
  "pl-5 sm:pl-[7%] md:pl-[8%]",
];

/**
 * Stepped, uppercase editorial hero heading with subtle baseline hairlines,
 * muted-to-strong typographic hierarchy, and a right-to-left stagger animation.
 */
const EditorialHeroTitle: React.FC<{
  lines: EditorialTitleLine[];
  className?: string;
}> = ({ lines, className = "" }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.h1
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.11,
            delayChildren: 0.08,
          },
        },
      }}
      className={`mt-4 w-full font-title text-[clamp(2rem,5.2vw,4.95rem)] leading-[0.98] font-semibold tracking-[-0.03em] uppercase ${className}`}
    >
      {lines.map((line, i) => {
        const isMuted = line.tone === "muted";
        const indentClass = DEFAULT_INDENTS[i] ?? "pl-0";

        return (
          <motion.span
            key={`${line.text}-${i}`}
            variants={{
              hidden: { opacity: 0, x: 72 },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  duration: 0.72,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            className={`block border-b border-line/65 py-1.5 sm:py-2 ${indentClass} ${
              isMuted ? "text-ink/40" : "text-ink"
            }`}
          >
            <span className="block">{line.text}</span>
          </motion.span>
        );
      })}
    </motion.h1>
  );
};

export default EditorialHeroTitle;
