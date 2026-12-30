import React from "react";
import PlatformHero from "../components/sections/Platform/PlatformHero";
import ArchitectureExplorer from "../components/sections/Platform/ArchitectureExplorer";
import InteroperabilityAndMonitor from "../components/sections/Platform/InteroperabilityAndMonitor";
import ContactSection from "../components/sections/CaseStudy/ContactSection";

const PlatformPage: React.FC = () => {
  return (
    <main>
      <PlatformHero />
      <ArchitectureExplorer />
      <InteroperabilityAndMonitor />
      <ContactSection />
    </main>
  );
};

export default PlatformPage;
