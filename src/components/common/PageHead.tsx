import type { ReactNode } from "react";

/** Banner for inner pages, built from the ring in the BioCipher logo. */
export default function PageHead({
  children,
  fade = false,
}: {
  children: ReactNode;
  /** Dissolve the ring when another white section follows. */
  fade?: boolean;
}) {
  return (
    <div className="relative overflow-hidden bg-paper text-ink">
      <svg
        viewBox="0 0 800 800"
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 h-[150%] max-w-none translate-x-[38%] -translate-y-1/2 md:translate-x-[16%]"
      >
        <defs>
          <linearGradient id="ring-wing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8fd0f4" />
            <stop offset="0.5" stopColor="#a08fc6" stopOpacity="0.6" />
            <stop offset="1" stopColor="#cda3d8" />
          </linearGradient>
        </defs>
        <g className="ring-turn">
          <circle cx="400" cy="400" r="280" fill="none" stroke="url(#ring-wing)" strokeWidth="92" />
          {Array.from({ length: 48 }, (_, i) => {
            const a = (i / 48) * Math.PI * 2;
            const r = 375;
            return (
              <circle
                key={i}
                cx={400 + Math.cos(a) * r}
                cy={400 + Math.sin(a) * r}
                r={2 + ((i * 7) % 5)}
                fill={i % 3 ? "#27a5de" : "#ab7eb7"}
                opacity={0.35 + ((i * 11) % 6) / 10}
              />
            );
          })}
        </g>
      </svg>
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent" />
      {fade && (
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white from-25% to-transparent" />
      )}
      <div className="under-sheet shell relative pt-40 md:pt-52">{children}</div>
    </div>
  );
}
