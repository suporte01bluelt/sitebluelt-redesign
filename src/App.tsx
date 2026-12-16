import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { OperationsStory } from "./components/layout/OperationsStory";
import { AboutSection } from "./components/sections/AboutSection";
import { BenefitsSection } from "./components/sections/BenefitsSection";
import { ContactSection } from "./components/sections/ContactSection";
import { HeroSection } from "./components/sections/HeroSection";
import { OperationsSteps } from "./components/sections/OperationsSteps";
import { SolutionsSection } from "./components/sections/SolutionsSection";
import { WorkflowSection } from "./components/sections/WorkflowSection";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <OperationsStory>
          <HeroSection />
          <BenefitsSection />
          <WorkflowSection />
          <OperationsSteps />
        </OperationsStory>
        <SolutionsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
