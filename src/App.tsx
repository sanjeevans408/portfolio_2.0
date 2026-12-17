import { MotionConfig } from "framer-motion";
import MainLayout from "./layouts/MainLayout";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import Experience from "./components/experience/Experience";
import Contact from "./components/contact/Contact";
import PortfolioAgent, { IntelligenceCenter } from "./components/assistant/PortfolioAgent";
import ClientChallenge from "./components/game/ClientChallenge";
import { useNexus } from "./lib/nexus";

export default function App() {
  const recruiter = useNexus((s) => s.recruiter);
  return (
    <MotionConfig reducedMotion={recruiter ? "always" : "user"}>
      <MainLayout>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <IntelligenceCenter />
        <ClientChallenge />
        <Contact />
      </MainLayout>
      <PortfolioAgent />
    </MotionConfig>
  );
}
