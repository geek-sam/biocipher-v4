import ContactSection from "../components/sections/CaseStudy/ContactSection";
import FAQSection from "../components/sections/Home/FAQSection";
import GlobalImperative from "../components/sections/Home/GlobalImperative";
import HomeExperience from "../components/sections/Home/HomeExperience";
import ProcessSection from "../components/sections/Home/ProcessSection";
import ServicesSection from "../components/sections/Home/ServiceSection";
import ValueArchitecture from "../components/sections/Home/ValueArchitecture";

const HomePage: React.FC = () => {
  return (
    <main>
      <HomeExperience />
      <div className="sheet bg-paper">
        <GlobalImperative />
        <ServicesSection />
        <ProcessSection />
      </div>
      <div className="sheet sheet-flip bg-paper">
        <ValueArchitecture />
      </div>
      <div className="sheet bg-paper">
        <FAQSection />
      </div>
      <ContactSection />
    </main>
  );
};

export default HomePage;
