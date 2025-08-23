import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

// Language Context
interface LanguageContextType {
  lang: 'pt' | 'en' | 'es';
  setLang: (lang: 'pt' | 'en' | 'es') => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<'pt' | 'en' | 'es'>(
    (localStorage.getItem('language') as 'pt' | 'en' | 'es') || 'pt'
  );

  useEffect(() => {
    localStorage.setItem('language', lang);
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Objeto de Traduções (removidas duplicatas)
const translations: Record<'pt' | 'en' | 'es', Record<string, string>> = {
  pt: {
    home: 'Home',
    sobre: 'Sobre',
    projetos: 'Projetos',
    contato: 'Contato',
    downloadCV: 'Download CV',
    idioma: 'Idioma',
    desenvolvedorJavaWeb: 'Desenvolvedor Java Web',
    olaDesenvolvedor: 'Olá, sou um desenvolvedor com mais de 3 anos de experiência, dedicado a criar experiências envolventes, sempre fundamentadas em princípios de simplicidade e modernidade.',
    criandoSolucoes: 'Criando soluções valiosas e agradáveis para as pessoas.',
    descricaoSobre: 'Engenheiro de Software e Desenvolvedor Full Stack com experiência no desenvolvimento de aplicações Java Web escaláveis. Tenho experiência na criação de APIs RESTful com Spring Boot, Hibernate e PostgreSQL, além de front-end com React e Typescript. Atualmente, busco aprimorar minhas habilidades em arquitetura de software e desenvolvimento back-end de alto desempenho. Meu foco é criar soluções tecnológicas eficientes e inovadoras que agreguem valor aos negócios.',
    experienciaProfissional: 'Experiência Profissional:',
    softvibeCEO: 'Softvibe 09/2024 - atual (CEO - Chief Executive Officer)',
    blueltCTO: 'Bluelt 03/2025 - atual (CTO - Chief Technology Officer)',
    blueltEngenheiro: 'Bluelt 11/2023 - 02/2025 (Engenheiro de Software e Gerente de Projetos)',
    magparanaAnalistaSistemas: 'Magparaná 08/2023 - 12/2023 (Analista de Sistemas e Desenvolvedor Web)',
    magparanaAnalistaIntegracao: 'Magparaná 04/2023 - 08/2023 (Analísta de Integração e B.I.)',
    confidencialidade: 'Em razão da confidencialidade, alguns dos meus projetos não são mostrados publicamente. Entre em contato para mais detalhes.',
    verProjeto: 'Ver projeto',
    minhasStacks: 'Minhas Stacks',
    digaOi: 'Diga Oi!',
    vouFicarFeliz: 'Vou ficar feliz com seu contato',
    direitosReservados: '2025 | Desenvolvido por Raphael.',
    blueltDescription: 'Sistema padrão ISO multi-tenant de planejamento de estoque com API em Java 21/Spring Boot e frontend em React 19/TypeScript. Integra PostgreSQL 16, usa JWT para autenticação e está preparado para microsserviços. Analisa 3 anos de movimentações, sugerindo quantidades, compras e transferências. Oferece interface escalável com temas e Kanban. Configurado para múltiplos ambientes, garante manutenção e escalabilidade.',
    insurexDescription: 'Sistema padrão ISO para assessoria que presta serviços a corretoras de seguros, com API RESTful multi-tenant em PostgreSQL com dados criptografados e frontend em React 19/TypeScript. Gerencia cotações, sinistros e faturamento com JWT (Permissões via Perfil de usuário) e tenant_id. Frontend escalável com temas claro/escuro, integração RESTful, e suporte a dev/test/prod via Swagger UI. Estruturado em módulos reutilizáveis, facilita manutenção e é conversível para microsserviços.',
  },
  en: {
    home: 'Home',
    sobre: 'About',
    projetos: 'Projects',
    contato: 'Contact',
    downloadCV: 'Download CV',
    idioma: 'Language',
    desenvolvedorJavaWeb: 'Java Web Developer',
    olaDesenvolvedor: 'Hello, I am a developer with over 3 years of experience, dedicated to creating engaging experiences, always grounded in principles of simplicity and modernity.',
    criandoSolucoes: 'Creating valuable and pleasant solutions for people.',
    descricaoSobre: 'Software Engineer and Full Stack Developer with experience in developing scalable Java Web applications. I have experience in creating RESTful APIs with Spring Boot, Hibernate, and PostgreSQL, as well as front-end with React and TypeScript. Currently, I seek to improve my skills in software architecture and high-performance back-end development. My focus is on creating efficient and innovative technological solutions that add value to businesses.',
    experienciaProfissional: 'Professional Experience:',
    softvibeCEO: 'Softvibe 09/2024 - current (CEO - Chief Executive Officer)',
    blueltCTO: 'Bluelt 03/2025 - current (CTO - Chief Technology Officer)',
    blueltEngenheiro: 'Bluelt 11/2023 - 02/2025 (Software Engineer and Project Manager)',
    magparanaAnalistaSistemas: 'Magparaná 08/2023 - 12/2023 (Systems Analyst and Web Developer)',
    magparanaAnalistaIntegracao: 'Magparaná 04/2023 - 08/2023 (Integration and B.I. Analyst)',
    confidencialidade: 'Due to confidentiality, some of my projects are not publicly shown. Contact me for more details.',
    verProjeto: 'View project',
    minhasStacks: 'My Stacks',
    digaOi: 'Say Hi!',
    vouFicarFeliz: 'I will be happy with your contact',
    direitosReservados: '2025 | Developed by Raphael.',
    blueltDescription: 'ISO standard multi-tenant inventory planning system with API in Java 21/Spring Boot and frontend in React 19/TypeScript. Integrates PostgreSQL 16, uses JWT for authentication and is prepared for microservices. Analyzes 3 years of movements, suggesting quantities, purchases and transfers. Offers scalable interface with themes and Kanban. Configured for multiple environments, ensures efficient maintenance and scalability.',
    insurexDescription: 'ISO standard system for brokerage that provides services to insurance brokers, with RESTful multi-tenant API in PostgreSQL with encrypted data and frontend in React 19/TypeScript. Manages quotes, claims and billing with JWT (Permissions via user profile) and tenant_id. Scalable frontend with light/dark themes, RESTful integration, and support for dev/test/prod via Swagger UI. Structured in reusable modules, facilitates maintenance and is convertible to microservices.',
  },
  es: {
    home: 'Inicio',
    sobre: 'Sobre',
    projetos: 'Proyectos',
    contato: 'Contacto',
    downloadCV: 'Descargar CV',
    idioma: 'Idioma',
    desenvolvedorJavaWeb: 'Desarrollador Java Web',
    olaDesenvolvedor: 'Hola, soy un desarrollador con más de 3 años de experiencia, dedicado a crear experiencias atractivas, siempre basadas en principios de simplicidad y modernidad.',
    criandoSolucoes: 'Creando soluciones valiosas y agradables para las personas.',
    descricaoSobre: 'Ingeniero de Software y Desarrollador Full Stack con experiencia en el desarrollo de aplicaciones Java Web escalables. Tengo experiencia en la creación de APIs RESTful con Spring Boot, Hibernate y PostgreSQL, además de front-end con React y TypeScript. Actualmente, busco mejorar mis habilidades en arquitectura de software y desarrollo back-end de alto rendimiento. Mi enfoque es crear soluciones tecnológicas eficientes e innovadoras que agreguen valor a los negocios.',
    experienciaProfissional: 'Experiencia Profesional:',
    softvibeCEO: 'Softvibe 09/2024 - actual (CEO - Chief Executive Officer)',
    blueltCTO: 'Bluelt 03/2025 - actual (CTO - Chief Technology Officer)',
    blueltEngenheiro: 'Bluelt 11/2023 - 02/2025 (Ingeniero de Software y Gerente de Proyectos)',
    magparanaAnalistaSistemas: 'Magparaná 08/2023 - 12/2023 (Analista de Sistemas y Desarrollador Web)',
    magparanaAnalistaIntegracao: 'Magparaná 04/2023 - 08/2023 (Analista de Integración y B.I.)',
    confidencialidade: 'Debido a la confidencialidad, algunos de mis proyectos no se muestran públicamente. Contáctame para más detalles.',
    verProjeto: 'Ver proyecto',
    minhasStacks: 'Mis Stacks',
    digaOi: '¡Di Hola!',
    vouFicarFeliz: 'Estaré feliz con tu contacto',
    direitosReservados: '2025 | Desarrollado por Raphael.',
    blueltDescription: 'Sistema estándar ISO multi-tenant de planificación de inventario con API en Java 21/Spring Boot y frontend en React 19/TypeScript. Integra PostgreSQL 16, usa JWT para autenticación y está preparado para microservicios. Analiza 3 años de movimientos, sugiriendo cantidades, compras y transferencias. Ofrece interfaz escalable con temas y Kanban. Configurado para múltiples entornos, garantiza mantenimiento eficiente y escalabilidad.',
    insurexDescription: 'Sistema estándar ISO para asesoría que presta servicios a corredurías de seguros, con API RESTful multi-tenant en PostgreSQL con datos encriptados y frontend en React 19/TypeScript. Gestiona cotizaciones, siniestros y facturación con JWT (Permisos vía perfil de usuario) y tenant_id. Frontend escalable con temas claro/oscuro, integración RESTful, y soporte para dev/test/prod vía Swagger UI. Estructurado en módulos reutilizables, facilita mantenimiento y es convertible a microservicios.',
  },
};

// Função t (traduzir)
const t = (key: string, lang: 'pt' | 'en' | 'es'): string => translations[lang][key] || key;

const PROJECTS = [
  {
    title: "Bluelt Plataform",
    href: "https://cliente2.blueltsystem.com.br/login",
    descriptionKey: 'blueltDescription',
    image: "/demoBlueltPlataform.png",
    thumb: null,
  },
  {
    title: "Insurex",
    href: "https://insurex.com.br/login",
    descriptionKey: 'insurexDescription',
    image: "/insurexDemo.png",
    thumb: null,
  }
];

const STACKS = [
  { name: 'JIRA', icon: 'https://ext.same-assets.com/924850957/2838098675.svg' },
  { name: 'Confluence', icon: 'https://ext.same-assets.com/924850957/2018733539.svg' },
];

const SKILLS = [
  // Design e Experiência do Usuário
  "Research & Audit",
  "User Research & Interviews",
  "Usability Testing",
  "Affinity Mapping",
  "Heuristic Evaluation",
  "Competitive Analysis",
  "UI/UX Design",
  "User-Centered Design (UCD)",
  "Design Thinking",
  "Product Strategy",
  "Design & Prototyping",
  "Data-Driven Design",
  // Desenvolvimento e Programação
  "Coding",
  "HTML & CSS",
  "Sass/Less/Compass",
  "Bootstrap",
  "Frameworks",
  "Java",
  "Spring Framework",
  "Programação Orientada a Objetos (POO)",
  "Back-End Development",
  "PostgreSQL",
  "JPA (Java Persistence API)",
  "JavaScript",
  "React",
  "TypeScript",
  "Vite",
  "Hibernate",
  "Flyway",
  "JWT (JSON Web Tokens)",
  "Swagger UI",
  "Apache Tomcat",
  "WildFly",
  "Maven",
  "Eclipse",
  "JSON",
  "HikariCP",
  "SLF4J/Logback",
  "Jakarta EE",
  "PrimeFaces",
  "Ehcache",
  "Apache POI",
  "Twilio",
  "Guava",
  "JAXB",
  // Arquitetura e Ferramentas
  "Multi-Tenancy",
  "Microservices Architecture",
  "Security Configuration",
  "Database Design",
  "Agile Development",
  "Kanban",
  "Drag-and-Drop",
  "Infinite Pagination",
  "ESLint",
  "Netlify",
  "Git"
];

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

const AppContent = () => {
  const { lang, setLang } = useLanguage();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const languageNames = {
    pt: 'Português',
    en: 'English',
    es: 'Español',
  };

  const languageFlags = {
    pt: 'https://flagcdn.com/pt.svg',
    en: 'https://flagcdn.com/us.svg',
    es: 'https://flagcdn.com/es.svg',
  };

  const getCVPath = (lang: 'pt' | 'en' | 'es') => {
    const langMap = {
      'pt': 'português',
      'en': 'english',
      'es': 'español',
    };
    return `/resume/Raphael_Fernandes_CV_22-07-2025_${langMap[lang]}.pdf`;
  };

  const NAV_LINKS = [
    { name: 'home', href: '#iamrakesh', active: true },
    { name: 'sobre', href: '#about' },
    { name: 'projetos', href: '#works' },
    { name: 'contato', href: '#contact' },
    { name: 'downloadCV', href: getCVPath(lang) },
    { name: 'idioma', href: '' }, // Tratado especialmente para dropdown
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isDropdownOpen && !(event.target as HTMLElement).closest('.language-dropdown')) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isDropdownOpen]);

  return (
    <div className="min-h-screen w-full bg-light font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-dark text-light shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center py-6 px-4 lg:px-0">
          <a href="/" className="text-base md:text-2xl font-bold tracking-wide">
            <span className="text-primary"></span>Raphael Fernandes
          </a>
          <nav className="hidden md:flex space-x-8 text-base">
            {NAV_LINKS.map(link => (
              link.name === 'idioma' ? (
                <div key={link.name} className="relative language-dropdown">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="hover:text-gray-300 transition-colors flex items-center gap-2"
                  >
                    <img src={languageFlags[lang]} alt={languageNames[lang]} width="20" />
                    {languageNames[lang]}
                  </button>
                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 bg-white text-dark rounded shadow-lg p-2 w-32">
                      <button
                        onClick={() => { setLang('pt'); setIsDropdownOpen(false); }}
                        className="flex items-center gap-2 w-full hover:bg-gray-100 p-1 rounded"
                      >
                        <img src="https://flagcdn.com/pt.svg" alt="Português" width="20" />
                        Português
                      </button>
                      <button
                        onClick={() => { setLang('en'); setIsDropdownOpen(false); }}
                        className="flex items-center gap-2 w-full hover:bg-gray-100 p-1 rounded"
                      >
                        <img src="https://flagcdn.com/us.svg" alt="English" width="20" />
                        English
                      </button>
                      <button
                        onClick={() => { setLang('es'); setIsDropdownOpen(false); }}
                        className="flex items-center gap-2 w-full hover:bg-gray-100 p-1 rounded"
                      >
                        <img src="https://flagcdn.com/es.svg" alt="Español" width="20" />
                        Español
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className={`hover:text-gray-300 transition-colors ${link.active ? "text-primary font-semibold" : ""}`}
                  target={link.name === 'downloadCV' ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                >
                  {t(link.name, lang)}
                </a>
              )
            ))}
          </nav>
          {/* Dropdown de idioma para mobile */}
          <div className="md:hidden absolute top-6 right-4">
            <div className="relative language-dropdown">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="hover:text-gray-300 transition-colors flex items-center gap-2"
              >
                <img src={languageFlags[lang]} alt={languageNames[lang]} width="20" />
                {languageNames[lang]}
              </button>
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 bg-white text-dark rounded shadow-lg p-2 w-32">
                  <button
                    onClick={() => { setLang('pt'); setIsDropdownOpen(false); }}
                    className="flex items-center gap-2 w-full hover:bg-gray-100 p-1 rounded"
                  >
                    <img src="https://flagcdn.com/pt.svg" alt="Português" width="20" />
                    Português
                  </button>
                  <button
                    onClick={() => { setLang('en'); setIsDropdownOpen(false); }}
                    className="flex items-center gap-2 w-full hover:bg-gray-100 p-1 rounded"
                  >
                    <img src="https://flagcdn.com/us.svg" alt="English" width="20" />
                    English
                  </button>
                  <button
                    onClick={() => { setLang('es'); setIsDropdownOpen(false); }}
                    className="flex items-center gap-2 w-full hover:bg-gray-100 p-1 rounded"
                  >
                    <img src="https://flagcdn.com/es.svg" alt="Español" width="20" />
                    Español
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-dark text-light px-4 pt-16 pb-24">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-4">
            <span className="text-primary"></span> {t('desenvolvedorJavaWeb', lang)}
          </h1>
          <p className="text-grayText text-lg sm:text-xl max-w-2xl mx-auto mb-6">
            {t('olaDesenvolvedor', lang)} <span className="inline-block align-middle"><img src="https://ext.same-assets.com/924850957/3550301662.svg" alt="emoji" className="inline w-6 h-6" /></span>
          </p>
          <div className="flex justify-center flex-wrap gap-2 items-center mt-4">
          </div>
        </div>
      </section>

      {/* Sobre/Perfil */}
      <section id="about" className="relative bg-light py-16 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-peach via-cardBg to-orange p-2">
            <div className="w-full h-full bg-slate-200 rounded-xl flex items-center justify-center">
              <img
                src="/foto.png"
                alt="Perfil"
                className="object-cover w-full h-full"
                style={{ objectPosition: "50% 0%" }}
              />
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6 text-dark">{t('criandoSolucoes', lang)}</h2>
            <p className="mb-5 text-grayText">
              {t('descricaoSobre', lang)}
            </p>
            <div className="mb-3">
              <b>{t('experienciaProfissional', lang)}</b>
              <ul className="space-y-1 mt-2 text-sm">
                <li><b>Softvibe</b> <span className="text-grayText">{t('softvibeCEO', lang)}</span></li>
                <li><b>Bluelt</b> <span className="text-grayText">{t('blueltCTO', lang)}</span></li>
                <li><b>Bluelt</b> <span className="text-grayText">{t('blueltEngenheiro', lang)}</span></li>
                <li><b>Magparaná</b> <span className="text-grayText">{t('magparanaAnalistaSistemas', lang)}</span></li>
                <li><b>Magparaná</b> <span className="text-grayText">{t('magparanaAnalistaIntegracao', lang)}</span></li>
              </ul>
            </div>
            <a href={getCVPath(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-5 px-6 py-2 bg-primary text-light rounded font-semibold hover:bg-dark transition-colors shadow">
              {t('downloadCV', lang)}
            </a>
          </div>
        </div>
      </section>

      {/* Seção Works */}
      <section id="works" className="bg-light py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl font-bold mb-2 text-dark">{t('projetos', lang)}</h2>
          <p className="text-center text-grayText mb-10">{t('confidencialidade', lang)}</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
            {PROJECTS.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl shadow-sm flex flex-col md:flex-row overflow-hidden border border-slate-100"
              >
                <div className="md:w-56 w-full h-48 md:h-auto flex-shrink-0 flex items-center justify-center bg-slate-50">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-semibold mb-1 text-dark">
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">
                        {item.title}
                      </a>
                    </h3>
                    <p className="text-grayText text-sm mb-2">{t(item.descriptionKey, lang)}</p>
                  </div>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-medium mt-2 hover:underline flex items-center gap-1 text-sm"
                  >
                    {t('verProjeto', lang)}
                    <svg fill="none" height="18" width="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="inline ml-1">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 7l-10 10M17 7H7m10 0v10" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stacks & Skills */}
      <section className="bg-dark text-light py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-2xl font-bold mb-8">{t('minhasStacks', lang)}</h2>
          <div className="flex flex-wrap justify-center gap-7 mb-10">
            {STACKS.map(stack => (
              <div key={stack.name} className="flex flex-col items-center">
                <img src={stack.icon} alt={stack.name} className="w-12 h-12 mb-1" />
                <span className="text-sm">{stack.name}</span>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-sm text-skillGray">
            <ul className="space-y-2">
              {SKILLS.slice(0, 20).map(skill => <li key={skill}>{skill}</li>)}
            </ul>
            <ul className="space-y-2">
              {SKILLS.slice(20, 40).map(skill => <li key={skill}>{skill}</li>)}
            </ul>
            <ul className="space-y-2">
              {SKILLS.slice(40).map(skill => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Say Hi & Footer */}
      <section id="contact" className="bg-dark text-light py-20 px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">{t('digaOi', lang)} <span className="inline-block align-middle"><img src="https://ext.same-assets.com/924850957/3550301662.svg" alt="hi" className="inline w-8 h-8" /></span></h2>
        <p className="mb-4">{t('vouFicarFeliz', lang)}</p>
        <div className="flex justify-center gap-8 my-6">
          <a href="https://github.com/raphaelfnds" target="_blank" rel="noopener noreferrer" className="hover:text-primary text-2xl flex items-center gap-2">
            {/* GitHub SVG */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.545 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.92 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" fill="#000000"/>
            </svg>
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/raphael-fernandes-3515901a6/" target="_blank" rel="noopener noreferrer" className="hover:text-primary text-2xl flex items-center gap-2">
            {/* LinkedIn SVG */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="4" fill="#0077B5"/><path fill="#fff" d="M6.94 9.59H4.77v8.56h2.17v-8.56zm-1.09-1.61c.74 0 1.2-.57 1.2-1.27-.01-.72-.46-1.27-1.18-1.27-.73 0-1.2.55-1.2 1.27 0 .7.46 1.27 1.17 1.27h.01zm7.05 1.61c-1.16 0-1.68.63-1.97 1.07v-1h-2.16c.03.66 0 8.56 0 8.56h2.16v-4.78c0-.26.02-.52.09-.7.2-.51.64-1.03 1.4-1.03.99 0 1.39.78 1.39 1.92v4.59h2.17v-4.92c.01-2.64-1.41-3.87-3.08-3.87z"/></svg> LinkedIn
          </a>
        </div>
        <a href="mailto:raphael@softvibe.com.br" className="inline-block font-semibold mt-4 text-primary hover:underline">raphael@softvibe.com.br</a>
      </section>
      <footer className="bg-light text-dark py-5 text-center text-sm border-t">
        {t('direitosReservados', lang)}
      </footer>
    </div>
  );
};