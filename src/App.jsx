import { useEffect, useState } from "react";
import Benefits from "./components/Benefits";
import ContactSection from "./components/ContactSection";
import DemoSection from "./components/DemoSection";
import DynamicBackground from "./components/DynamicBackground";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import LeadIntelligence from "./components/LeadIntelligence";
import LiveMetrics from "./components/LiveMetrics";
import MotionController from "./components/MotionController";
import Scalability from "./components/Scalability";
import SectionNavigator from "./components/SectionNavigator";
import VisualStory from "./components/VisualStory";
import { translations } from "./data/translations";

function detectInitialLanguage() {
  if (typeof navigator === "undefined") return "pl";
  return navigator.language.toLowerCase().startsWith("pl") ? "pl" : "en";
}

export default function App() {
  const [language, setLanguage] = useState(detectInitialLanguage);
  const copy = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#080b17] text-white">
      <DynamicBackground />
      <MotionController />
      <div className="relative z-10">
        <Header language={language} setLanguage={setLanguage} copy={copy.nav} />
        <SectionNavigator labels={copy.sectionNav} />
        <main>
          <Hero copy={copy.hero} />
          <VisualStory copy={copy.story} />
          <LiveMetrics copy={copy.metrics} />
          <DemoSection language={language} copy={copy.demo} />
          <Scalability copy={copy.scale} />
          <HowItWorks copy={copy.how} />
          <LeadIntelligence copy={copy.algorithm} />
          <Benefits copy={copy.benefits} />
          <ContactSection language={language} copy={copy.contact} />
        </main>
        <Footer copy={copy.footer} />
      </div>
    </div>
  );
}
