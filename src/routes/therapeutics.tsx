import React from "react";
import { MotionConfig } from "framer-motion";
import TherapeuticsHero from "../components/sections/Therapeutics/TherapeuticsHero";
import TherapeuticsPipelineSection from "../components/sections/Therapeutics/TherapeuticsPipelineSection";
import ContactSection from "../components/sections/CaseStudy/ContactSection";

const TherapeuticsPage: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <TherapeuticsHero />
        <TherapeuticsPipelineSection />
        <ContactSection />
      </main>
    </MotionConfig>
  );
};

export default TherapeuticsPage;
