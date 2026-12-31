import React from "react";
import { MotionConfig } from "framer-motion";
import TechnologyHero from "../components/sections/Technology/TechnologyHero";
import ArchitectureLayersSection from "../components/sections/Technology/ArchitectureLayersSection";
import HorizonRoadmapSection from "../components/sections/Technology/HorizonRoadmapSection";
import GovernanceReadinessSection from "../components/sections/Technology/GovernanceReadinessSection";
import ContactSection from "../components/sections/CaseStudy/ContactSection";

const TechnologyPage: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <TechnologyHero />
        <ArchitectureLayersSection />
        <HorizonRoadmapSection />
        <GovernanceReadinessSection />
        <ContactSection />
      </main>
    </MotionConfig>
  );
};

export default TechnologyPage;
