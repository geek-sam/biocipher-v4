import type { ReactNode } from "react";
import BioNetworkBackground from "../sections/Technology/BioNetworkBackground";
import ScrollButterflyBreak from "../sections/Therapeutics/ScrollButterflyBreak";

/** Banner for inner pages, powered by the interactive dew-drop DNA hero background. */
export default function PageHead({
  children,
  fade = false,
}: {
  children: ReactNode;
  /** Dissolve the bottom edge softly when another white section follows. */
  fade?: boolean;
}) {
  return (
    <>
      <div className="relative overflow-hidden bg-paper text-ink">
        {/* Interactive biotechnology dew-drop DNA helix & floating motes */}
        <BioNetworkBackground />

        {/* Soft readability scrim preserving hover visibility on the right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/90 via-white/55 to-transparent"
        />
        {fade && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white from-15% to-transparent"
          />
        )}
        <div className="under-sheet shell relative z-10 pt-40 md:pt-52">
          {children}
        </div>
      </div>

      {/* Scroll-driven BioCipher butterfly gliding across the hero break */}
      <ScrollButterflyBreak />
    </>
  );
}
