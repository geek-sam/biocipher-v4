import React from "react";
import { MotionConfig } from "framer-motion";
import TherapeuticsHero from "../components/sections/Therapeutics/TherapeuticsHero";
import ScrollButterflyBreak from "../components/sections/Therapeutics/ScrollButterflyBreak";
import TherapeuticsPipelineSection from "../components/sections/Therapeutics/TherapeuticsPipelineSection";
import ContactSection from "../components/sections/CaseStudy/ContactSection";

const TherapeuticsPage: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <TherapeuticsHero />
        <ScrollButterflyBreak />
        <TherapeuticsPipelineSection />
        <ContactSection />
      </main>
    </MotionConfig>
  );
};

export default TherapeuticsPage;
