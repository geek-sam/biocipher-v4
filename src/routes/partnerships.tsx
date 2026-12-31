import React from "react";
import { MotionConfig } from "framer-motion";
import PartnershipsHero from "../components/sections/Partnerships/PartnershipsHero";
import PartnerSectorsSection from "../components/sections/Partnerships/PartnerSectorsSection";
import InvestorsSection from "../components/sections/Partnerships/InvestorsSection";
import ContactSection from "../components/sections/CaseStudy/ContactSection";

const PartnershipsPage: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <PartnershipsHero />
        <PartnerSectorsSection />
        <InvestorsSection />
        <ContactSection />
      </main>
    </MotionConfig>
  );
};

export default PartnershipsPage;
