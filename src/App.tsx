import React, { useEffect, useState } from "react";

const PROJECTS = [
  {
    title: "Gestão Financeira e de DRE",
    href: "#",
    description: 'Controle total de entradas e saídas financeiras com análises detalhadas para embasar suas decisões estratégicas.',
    image: "/finance-image.png",
  },
  {
    title: "BI Personalizado",
    href: "#",
    description: 'Dashboards interativos e em tempo real, adaptados para cada área do seu negócio, permitindo decisões rápidas e eficazes.',
    image: "/bi-image.png",
  },
  {
    title: "ODP (Gestão de Suprimentos)",
    href: "#",
    description: 'Nosso carro-chefe oferece sugestões automáticas de reabastecimento, garantindo um estoque saudável e integrado entre filiais.',
    image: "/odp-image.png",
  },
  {
    title: "POM (Gerenciamento de Requisições e Orçamentos)",
    href: "#",
    description: 'Centralize e organize todas as requisições de compra da sua empresa. Tudo em um único sistema para otimizar o fluxo de compras.',
    image: "/pom-image.png",
  },
];

const BENEFITS = [
  "Redução média de inventário",
  "Aumento de Disponibilidade",
  "Redução de Itens obsoletos",
  "Aumento de Giro",
  "Aumento de Vendas",
  "Visão 360 graus do seu estoque",
];

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleNavigation = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const href = target.getAttribute('href');
        if (href) {
          const sectionId = href.substring(1); // Extrai o ID (ex.: "home" de "#home")
          const section = document.getElementById(sectionId);
          if (section) {
            const headerHeight = document.querySelector('header')?.getBoundingClientRect().height || 0;
            window.scrollTo({
              top: section.offsetTop - headerHeight,
              behavior: 'smooth',
            });
            setIsMobileMenuOpen(false); // Fecha o menu ao navegar
          }
        }
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (isMobileMenuOpen && !(event.target as HTMLElement).closest('.mobile-menu')) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleNavigation);
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleNavigation);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  return (
    <div className="min-h-screen w-full bg-light font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-dark text-light shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center py-6 px-4 lg:px-0">
          <a href="/" className="flex items-center gap-2">
            <img src="/logoBluelt.png" alt="Logo Bluelt" className="h-11.5" style={{ height: '5rem' }} />
            <div className="flex flex-col" style={{ gap: '0.5rem', font: 'caption' }}>
              <span className="text-base md:text-2xl font-bold tracking-normal min-w-[120px]" style={{ fontSize: '3.1rem' }}>Bluelt</span>
              <span className="text-xs text-accent font-medium tracking-tighter" style={{ fontSize: '1.2rem', color: '#FFFFFF' }}>Gestão Inteligente</span>
            </div>
          </a>
          {/* Menu Desktop */}
          <nav className="hidden md:flex space-x-8 text-base">
            <a href="#home" className="hover:text-gray-300 transition-colors">Home</a>
            <a href="#about" className="hover:text-gray-300 transition-colors">Sobre</a>
            <a href="#services" className="hover:text-gray-300 transition-colors">Serviços</a>
            <a href="#contact" className="hover:text-gray-300 transition-colors">Contato</a>
            <a href="https://bluelt.atlassian.net/servicedesk/customer/portal/1/user/login?destination=portal%2F1" className="hover:text-gray-300 transition-colors" target="_blank" rel="noopener noreferrer">Suporte</a>
          </nav>
          {/* Menu Mobile */}
          <div className="md:hidden relative">
            <button
              onClick={(e) => {
                e.stopPropagation(); // Evita que o clique no botão dispare o handleClickOutside imediatamente
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              className="text-light focus:outline-none p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
            {isMobileMenuOpen && (
              <div className="absolute top-full right-0 mt-2 bg-dark text-light rounded shadow-lg p-4 w-48 mobile-menu">
                <a href="#home" className="block py-2 hover:text-gray-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
                <a href="#about" className="block py-2 hover:text-gray-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Sobre</a>
                <a href="#services" className="block py-2 hover:text-gray-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Serviços</a>
                <a href="#contact" className="block py-2 hover:text-gray-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Contato</a>
                <a href="https://bluelt.atlassian.net/servicedesk/customer/portal/1/user/login?destination=portal%2F1" className="block py-2 hover:text-gray-300 transition-colors" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)}>Suporte</a>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-dark text-light px-4 pt-24 pb-24" style={{ backgroundImage: 'url(/capaBluelt.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-4">
            Transforme dados em decisões estratégicas
          </h1>
          <p className="text-grayText text-lg sm:text-xl max-w-2xl mx-auto mb-6">
            
          </p>
        </div>
      </section>

      {/* 
      <section id="about" className="relative bg-light py-20 px-4">
        <div className="max-w-6xl mx-auto relative">
          <div className="rounded-2xl overflow-hidden">
            <img src="/sobre.jpg" alt="Sobre Bluelt" className="object-cover w-full" style={{ height: '20rem', opacity: 0.1 }} />
            <div className="absolute top-0 left-0 w-full flex justify-center mt-6">
              <h2 className="text-3xl font-bold text-dark p-4">
                Sobre
              </h2>
            </div>
            <div className="absolute top-[5rem] left-0 w-full p-6">
              <div>
                <p className="mb-5 text-grayText text-sm text-justify">
                  A Bluelt emerge no mercado com uma proposta inovadora, destinada a revolucionar a maneira como as empresas gerenciam seus processos e tomam decisões estratégicas. Nosso software avançado transcende o conceito tradicional de ferramenta, posicionando-se como uma peça central para otimizar a eficiência operacional, oferecer decisões inteligentes fundamentadas em dados precisos e tratados, e proporcionar uma visão macro abrangente do negócio. Desenvolvemos soluções completas e personalizadas que atendem a todas as áreas da empresa, desde a gestão de estoque e suprimentos até o controle financeiro e a análise de business intelligence (BI). Com recursos como o ODP (Gestão de Suprimentos), que sugere reabastecimentos de forma estratégica, e o POM (Gerenciamento de Requisições e Orçamentos), que centraliza requisições de compra, a Bluelt garante redução de custos, aumento da disponibilidade de produtos e uma gestão integrada entre filiais. Nosso compromisso é empoderar os gestores com informações em tempo real, promovendo uma operação mais ágil, sustentável e alinhada aos objetivos estratégicos, transformando desafios em oportunidades de crescimento.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Sobre */}
      <section id="about" className="relative bg-light py-20 px-4">
        <div className="max-w-6xl mx-auto relative">
          <div className="rounded-2xl overflow-hidden pb-4">
            <img
              src="/sobre.jpg"
              alt="Sobre Bluelt"
              className="object-cover w-full md:h-[20rem] h-[35rem]"
              style={{ opacity: 0.1, borderRadius: '1rem' }} // Adicionado border-radius
            />
            <div className="absolute top-0 left-0 w-full flex justify-center mt-6">
              <h2 className="text-3xl font-bold text-dark p-4">Sobre</h2>
            </div>
            <div className="absolute top-[5rem] left-0 w-full p-6">
              <div>
                <p className="mb-5 text-grayText text-sm text-justify">
                  A Bluelt emerge no mercado com uma proposta inovadora, destinada a revolucionar a maneira como as empresas gerenciam seus processos e tomam decisões estratégicas. Nosso software avançado transcende o conceito tradicional de ferramenta, posicionando-se como uma peça central para otimizar a eficiência operacional, oferecer decisões inteligentes fundamentadas em dados precisos e tratados, e proporcionar uma visão macro abrangente do negócio. Desenvolvemos soluções completas e personalizadas que atendem a todas as áreas da empresa, desde a gestão de estoque e suprimentos até o controle financeiro e a análise de business intelligence (BI). Com recursos como o ODP (Gestão de Suprimentos), que sugere reabastecimentos de forma estratégica, e o POM (Gerenciamento de Requisições e Orçamentos), que centraliza requisições de compra, a Bluelt garante redução de custos, aumento da disponibilidade de produtos e uma gestão integrada entre filiais. Nosso compromisso é empoderar os gestores com informações em tempo real, promovendo uma operação mais ágil, sustentável e alinhada aos objetivos estratégicos, transformando desafios em oportunidades de crescimento.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção Services */}
      <section id="services" className="bg-light py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl font-bold mb-2 text-dark">Nossos Serviços</h2>
          <p className="text-center text-grayText mb-10">Soluções personalizadas para otimizar sua gestão.</p>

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
                      <span>{item.title}</span>
                    </h3>
                    <p className="text-grayText text-sm mb-2">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="bg-dark text-light py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-2xl font-bold mb-8">Com a Bluelt você tem:</h2>
          <div className="grid md:grid-cols-3 gap-8 text-sm text-skillGray">
            <ul className="space-y-2">
              {BENEFITS.slice(0, 2).map(benefit => <li key={benefit}>{benefit}</li>)}
            </ul>
            <ul className="space-y-2">
              {BENEFITS.slice(2, 4).map(benefit => <li key={benefit}>{benefit}</li>)}
            </ul>
            <ul className="space-y-2">
              {BENEFITS.slice(4).map(benefit => <li key={benefit}>{benefit}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Contato & Footer */}
      <section id="contact" className="bg-dark text-light py-20 px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">Você está pronto para transformar o seu negócio?</h2>
        <p className="mb-4">Junte-se aos gestores que já estão colhendo os benefícios...</p>
        <div className="flex justify-center gap-8 my-6">
          {/* Adicione links corporativos se disponíveis, ex.: redes sociais do PDF */}
        </div>
        <a href="mailto:comercial@bluelt.com.br" className="inline-block font-semibold mt-4 text-primary hover:underline" style={{ color: '#FFFFFF' }}>comercial@bluelt.com.br</a>
        <p className="mt-2">42 99819-1259 | Ponta Grossa - PR</p>
      </section>
      <footer className="bg-light text-dark py-5 text-center text-sm border-t">
        2025 | Bluelt Gestão Inteligente
      </footer>
    </div>
  );
}