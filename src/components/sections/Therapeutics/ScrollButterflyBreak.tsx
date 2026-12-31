import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Scroll-driven BioCipher butterfly gliding from the left edge to the right
 * edge of the viewport across the hero break. Head and antennae point into the
 * direction of travel (rotated ~90deg clockwise) with a sculpted SVG body and
 * separate mirror/flap wrappers so both wings stay clearly visible.
 */
const ScrollButterflyBreak: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 96%", "end 14%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 22,
    mass: 0.7,
    restDelta: 0.001,
  });

  // Left edge (-10vw) to right edge (108vw) of the viewport
  const x = useTransform(smoothProgress, [0, 1], ["-10vw", "108vw"]);
  // Natural undulating flight arc
  const y = useTransform(
    smoothProgress,
    [0, 0.18, 0.36, 0.54, 0.72, 0.88, 1],
    [16, -16, 8, -22, -2, -16, 12],
  );
  // 90deg = facing right (+X); pitch nose up (<90) when climbing, down (>90) when descending
  const rotate = useTransform(
    smoothProgress,
    [0, 0.12, 0.27, 0.45, 0.63, 0.8, 0.94, 1],
    [76, 80, 102, 74, 98, 78, 100, 92],
  );
  // Subtle depth scale as it glides across
  const scale = useTransform(
    smoothProgress,
    [0, 0.28, 0.55, 0.82, 1],
    [0.92, 1.02, 1.08, 0.98, 0.92],
  );
  // Ambient shadow reacts to height
  const shadowScale = useTransform(
    smoothProgress,
    [0, 0.18, 0.36, 0.54, 0.72, 0.88, 1],
    [0.92, 0.68, 0.88, 0.6, 0.82, 0.66, 0.9],
  );
  const shadowOpacity = useTransform(
    smoothProgress,
    [0, 0.18, 0.36, 0.54, 0.72, 0.88, 1],
    [0.2, 0.1, 0.17, 0.08, 0.14, 0.09, 0.18],
  );

  // Smooth, buoyant wingbeat kept under 46deg so both wings stay clearly visible
  const flapTransition = {
    duration: 0.78,
    repeat: Infinity,
    ease: [0.36, 0, 0.2, 1] as const,
    times: [0, 0.34, 0.58, 1],
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none relative z-30 -mt-16 h-36 w-full overflow-x-clip overflow-y-visible select-none sm:-mt-20 sm:h-40"
    >
      <motion.div
        style={
          reduceMotion
            ? { left: "50%", x: "-50%", y: -4 }
            : { x, y, scale }
        }
        className="absolute top-1/2 left-0 -mt-12 will-change-transform sm:-mt-14"
      >
        {/* Gentle micro-bob independent of scroll */}
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [0, -6, -1, -8, 0],
                }
          }
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: 2.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
          className="relative flex flex-col items-center"
        >
          {/* Rotate the butterfly so its head & antennae face the direction of travel */}
          <motion.div
            style={
              reduceMotion ? { rotate: 90 } : { rotate }
            }
            className="relative flex items-center justify-center"
          >
            {/* Mirrored two-wing BioCipher butterfly with sculpted SVG body */}
            <div
              className="relative flex items-center justify-center drop-shadow-[0_10px_18px_rgb(87_74_142/0.22)]"
              style={{
                perspective: "520px",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Left wing (rotates cleanly on its right hinge) */}
              <motion.div
                className="origin-right will-change-transform"
                animate={
                  reduceMotion ? undefined : { rotateY: [8, 46, 38, 8] }
                }
                transition={reduceMotion ? undefined : flapTransition}
              >
                <img
                  src="/images/logo-wing.webp"
                  alt=""
                  className="block h-20 w-auto sm:h-24"
                />
              </motion.div>

              {/* Sculpted butterfly body (head + antennae face UP locally → RIGHT when rotated 90°) */}
              <svg
                viewBox="0 0 28 92"
                className="relative z-10 -mx-[13px] h-[74px] w-auto shrink-0 sm:-mx-[16px] sm:h-[88px]"
                fill="none"
              >
                <defs>
                  <linearGradient id="bf-body-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#211a42" />
                    <stop offset="42%" stopColor="#2e2558" />
                    <stop offset="78%" stopColor="#574a8e" />
                    <stop offset="100%" stopColor="#7f4e8d" />
                  </linearGradient>
                </defs>

                {/* Curved antennae */}
                <path
                  d="M12.5 23 C10.5 14, 7 8, 3.5 4.5"
                  stroke="#211a42"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  opacity="0.82"
                />
                <circle cx="3.2" cy="4.2" r="1.4" fill="#211a42" opacity="0.85" />
                <path
                  d="M15.5 23 C17.5 14, 21 8, 24.5 4.5"
                  stroke="#211a42"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  opacity="0.82"
                />
                <circle cx="24.8" cy="4.2" r="1.4" fill="#211a42" opacity="0.85" />

                {/* Head */}
                <ellipse cx="14" cy="25" rx="3.4" ry="3.2" fill="#211a42" />
                {/* Thorax */}
                <ellipse cx="14" cy="39" rx="4.6" ry="12.5" fill="url(#bf-body-grad)" />
                {/* Tapered Abdomen */}
                <path
                  d="M14 48 C17.8 54, 17.2 72, 14 86 C10.8 72, 10.2 54, 14 48 Z"
                  fill="url(#bf-body-grad)"
                />
                {/* Subtle dorsal highlight */}
                <ellipse
                  cx="14"
                  cy="38"
                  rx="1.6"
                  ry="8"
                  fill="#95d4f6"
                  opacity="0.28"
                />
              </svg>

              {/* Right wing (flap wrapper is separate from the mirrored img!) */}
              <motion.div
                className="origin-left will-change-transform"
                animate={
                  reduceMotion ? undefined : { rotateY: [-8, -46, -38, -8] }
                }
                transition={reduceMotion ? undefined : flapTransition}
              >
                <img
                  src="/images/logo-wing.webp"
                  alt=""
                  className="block h-20 w-auto -scale-x-100 sm:h-24"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Soft altitude shadow stays level underneath */}
          <motion.span
            style={
              reduceMotion
                ? { scale: 0.8, opacity: 0.14 }
                : { scale: shadowScale, opacity: shadowOpacity }
            }
            className="mt-1 block h-3 w-16 rounded-full bg-night blur-[7px]"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ScrollButterflyBreak;
