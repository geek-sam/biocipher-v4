import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowLeftRight,
  GitBranch,
  Lock,
  Network,
  Shield,
} from "lucide-react";
import {
  interoperabilityCapabilities,
  pathogenDatasets,
  type InteroperabilityCapability,
} from "../../../data/platformData";
import { Scan } from "../../common/Reveal";

const capabilityIcon = (icon: InteroperabilityCapability["icon"]) => {
  switch (icon) {
    case "fhir":
      return GitBranch;
    case "abdm":
      return Shield;
    case "lims":
      return ArrowLeftRight;
    case "federated":
      return Lock;
  }
};

const CHART_WIDTH = 560;
const CHART_HEIGHT = 230;
const PADDING = { top: 24, right: 20, bottom: 34, left: 42 };
const Y_TICKS = [20, 40, 60, 80];
const Y_MIN = 10;
const Y_MAX = 85;

function getCoordinates(points: { quarter: string; value: number }[]) {
  const innerW = CHART_WIDTH - PADDING.left - PADDING.right;
  const innerH = CHART_HEIGHT - PADDING.top - PADDING.bottom;

  return points.map((pt, i) => {
    const x =
      PADDING.left + (i / Math.max(points.length - 1, 1)) * innerW;
    const y =
      PADDING.top + (1 - (pt.value - Y_MIN) / (Y_MAX - Y_MIN)) * innerH;
    return { ...pt, x, y };
  });
}

const InteroperabilityAndMonitor: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>("e-coli");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeDataset =
    pathogenDatasets.find((d) => d.id === selectedId) ?? pathogenDatasets[2];
  const coords = getCoordinates(activeDataset.points);

  const linePath = coords
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  const baselineY = CHART_HEIGHT - PADDING.bottom;
  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${baselineY} L ${coords[0].x.toFixed(1)} ${baselineY} Z`;

  return (
    <section
      aria-label="Healthcare interoperability and AMR monitor"
      className="sheet sheet-flip under-sheet bg-mist text-ink"
    >
      <div className="shell pt-20 md:pt-28">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Left: Healthcare Interoperability */}
          <article className="petal-card flex flex-col justify-between border border-line/80 bg-paper p-7 shadow-[0_24px_60px_-38px_rgb(33_26_66/0.25)] sm:p-10">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-[10px_3px] bg-accent-soft text-azure">
                  <Network size={16} strokeWidth={2} />
                </span>
                <p className="text-xs font-semibold tracking-[0.15em] text-azure uppercase">
                  Healthcare Interoperability
                </p>
              </div>

              <Scan
                as="h2"
                className="title mt-5 text-[clamp(1.6rem,2.6vw,2.25rem)] text-ink"
              >
                Engineered for Existing Hospital &amp; Lab Infrastructure
              </Scan>

              <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-ink-2">
                BioCipher.ai integrates into clinical and laboratory environments
                without forcing rip-and-replace IT overhauls.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {interoperabilityCapabilities.map((cap) => {
                const Icon = capabilityIcon(cap.icon);
                return (
                  <div
                    key={cap.title}
                    className="group rounded-[18px_5px] border border-line/80 bg-mist/65 p-4 transition-[border-radius,border-color,background-color] duration-500 hover:rounded-[5px_18px] hover:border-steel hover:bg-primary-soft/60"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px_3px] bg-paper text-primary-dark shadow-xs transition-colors group-hover:bg-primary group-hover:text-white">
                        <Icon size={14} strokeWidth={2} />
                      </span>
                      <h3 className="text-sm font-semibold text-ink">
                        {cap.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-ink-2">
                      {cap.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </article>

          {/* Right: AMR & Pathogen Intelligence Monitor */}
          <article className="petal-card-flip flex flex-col justify-between border border-line/80 bg-paper p-7 shadow-[0_24px_60px_-38px_rgb(33_26_66/0.25)] sm:p-10">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-[10px_3px] bg-primary-soft text-primary-dark">
                      <Activity size={16} strokeWidth={2} />
                    </span>
                    <h2 className="title text-lg text-ink sm:text-xl">
                      AMR &amp; Pathogen Intelligence Monitor
                    </h2>
                  </div>
                  <p className="mt-1.5 text-xs text-ink-2">
                    Illustrative Platform Interface • De-identified Synthetic
                    Dataset
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-[12px_4px] border border-warning/45 bg-warning-soft px-3 py-1.5 text-xs font-semibold text-[#8a5d17]">
                  <AlertTriangle size={13} strokeWidth={2} />
                  {activeDataset.status}
                </span>
              </div>

              {/* Pathogen Selector Tabs */}
              <div
                role="tablist"
                aria-label="Select pathogen dataset"
                className="mt-6 flex flex-wrap gap-2"
              >
                {pathogenDatasets.map((dataset) => {
                  const active = dataset.id === selectedId;
                  return (
                    <button
                      key={dataset.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedId(dataset.id);
                        setHoveredIdx(null);
                      }}
                      className={`relative cursor-pointer px-4 py-2 text-xs font-semibold transition-colors sm:text-[13px] ${
                        active
                          ? "text-white"
                          : "rounded-[14px_4px] border border-line bg-mist/70 text-ink hover:border-steel hover:bg-primary-soft/70"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="monitor-active-tab"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-[14px_4px] bg-primary"
                        />
                      )}
                      <span className="relative">{dataset.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Chart Container */}
              <div className="mt-5 rounded-[20px_6px] border border-line/80 bg-mist/55 p-4 sm:p-5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-ink">
                    Resistance Index (%)
                  </span>
                  <span className="font-mono text-[11px] font-medium text-primary-dark">
                    Key Marker: {activeDataset.keyMarker}
                  </span>
                </div>

                <div className="relative w-full">
                  <svg
                    viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
                    className="h-auto w-full overflow-visible"
                    role="img"
                    aria-label={`${activeDataset.label} resistance index chart from Q2-25 to Q4-26`}
                  >
                    <defs>
                      <linearGradient
                        id="amr-area-gradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#1677b3"
                          stopOpacity="0.28"
                        />
                        <stop
                          offset="55%"
                          stopColor="#9d69ad"
                          stopOpacity="0.12"
                        />
                        <stop
                          offset="100%"
                          stopColor="#9d69ad"
                          stopOpacity="0.01"
                        />
                      </linearGradient>
                    </defs>

                    {/* Horizontal Grid Lines & Y-Axis Labels */}
                    {Y_TICKS.map((tick) => {
                      const innerH =
                        CHART_HEIGHT - PADDING.top - PADDING.bottom;
                      const y =
                        PADDING.top +
                        (1 - (tick - Y_MIN) / (Y_MAX - Y_MIN)) * innerH;
                      return (
                        <g key={tick}>
                          <line
                            x1={PADDING.left}
                            x2={CHART_WIDTH - PADDING.right}
                            y1={y}
                            y2={y}
                            stroke="#cfd8e6"
                            strokeDasharray="4 4"
                            strokeWidth="1"
                          />
                          <text
                            x={PADDING.left - 8}
                            y={y + 4}
                            textAnchor="end"
                            className="fill-ink-2 text-[11px] tabular-nums"
                          >
                            {tick}%
                          </text>
                        </g>
                      );
                    })}

                    {/* Area Fill */}
                    <motion.path
                      key={`area-${activeDataset.id}`}
                      d={areaPath}
                      fill="url(#amr-area-gradient)"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45 }}
                    />

                    {/* Trend Line */}
                    <motion.path
                      key={`line-${activeDataset.id}`}
                      d={linePath}
                      fill="none"
                      stroke="#1677b3"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    />

                    {/* Data Points & X-Axis Labels */}
                    {coords.map((pt, i) => {
                      const isLast = i === coords.length - 1;
                      const isHovered = hoveredIdx === i;
                      return (
                        <g
                          key={pt.quarter}
                          onMouseEnter={() => setHoveredIdx(i)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          onFocus={() => setHoveredIdx(i)}
                          onBlur={() => setHoveredIdx(null)}
                          tabIndex={0}
                          aria-label={`${pt.quarter}: ${pt.value}% resistance index`}
                          className="cursor-pointer outline-none"
                        >
                          {/* Invisible hit target */}
                          <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />

                          {/* Outer highlight ring */}
                          {(isLast || isHovered) && (
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={isHovered ? 10 : 8}
                              fill={isLast ? "#d9a653" : "#1677b3"}
                              opacity="0.22"
                            />
                          )}

                          {/* Visible point */}
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isLast || isHovered ? 5.5 : 4.2}
                            fill="#ffffff"
                            stroke={isLast ? "#d9a653" : "#1677b3"}
                            strokeWidth="2.5"
                          />

                          {/* Tooltip on hover/focus */}
                          {isHovered && (
                            <g>
                              <rect
                                x={pt.x - 26}
                                y={pt.y - 34}
                                width="52"
                                height="22"
                                rx="6"
                                fill="#211a42"
                              />
                              <text
                                x={pt.x}
                                y={pt.y - 19}
                                textAnchor="middle"
                                className="fill-white text-[11px] font-semibold tabular-nums"
                              >
                                {pt.value}%
                              </text>
                            </g>
                          )}

                          {/* X-axis Quarter Label */}
                          <text
                            x={pt.x}
                            y={CHART_HEIGHT - 10}
                            textAnchor="middle"
                            className="fill-ink-2 text-[11px] tabular-nums"
                          >
                            {pt.quarter}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeDataset.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-4 text-xs leading-relaxed text-ink-2"
              >
                {activeDataset.caption}
              </motion.p>
            </AnimatePresence>
          </article>
        </div>
      </div>
    </section>
  );
};

export default InteroperabilityAndMonitor;
