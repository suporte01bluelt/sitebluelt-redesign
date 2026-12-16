import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { AboutSection } from "./components/sections/AboutSection";
import { BenefitsSection } from "./components/sections/BenefitsSection";
import { CinematicSection } from "./components/sections/CinematicSection";
import { ClientsSection } from "./components/sections/ClientsSection";
import { ContactSection } from "./components/sections/ContactSection";
import { HeroSection } from "./components/sections/HeroSection";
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
        <HeroSection />
        <CinematicSection />
        <SolutionsSection />
        <WorkflowSection />
        <BenefitsSection />
        <ClientsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
