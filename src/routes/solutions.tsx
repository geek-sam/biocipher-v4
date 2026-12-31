import React from "react";
import { MotionConfig } from "framer-motion";
import SolutionsHero from "../components/sections/Solutions/SolutionsHero";
import SolutionsGrid from "../components/sections/Solutions/SolutionsGrid";
import ContactSection from "../components/sections/CaseStudy/ContactSection";

const SolutionsPage: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <SolutionsHero />
        <SolutionsGrid />
        <ContactSection />
      </main>
    </MotionConfig>
  );
};

export default SolutionsPage;
