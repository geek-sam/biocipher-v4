import { MotionConfig } from "framer-motion";
import AboutHero from "../components/sections/About/AboutHero";
import VisionMissionSection from "../components/sections/About/VisionMissionSection";
import TrajectorySection from "../components/sections/About/TrajectorySection";
import GovernanceSection from "../components/sections/About/GovernanceSection";
import ContactSection from "../components/sections/CaseStudy/ContactSection";

const AboutPage: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <AboutHero />
        <VisionMissionSection />
        <TrajectorySection />
        <GovernanceSection />
        <ContactSection />
      </main>
    </MotionConfig>
  );
};

export default AboutPage;
