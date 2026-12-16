import { site } from "../../config/site";
import { ClientsSection } from "./ClientsSection";

export function AboutSection() {
  return (
    <section
      id="about"
      className="about section-space"
      aria-labelledby="about-title"
    >
      <div className="site-container">
        <div className="about-grid">
          <div className="about-visual">
            <img
              src="/videos/posters/bluelt-conferencia.webp"
              alt="Conferência de mercadoria com leitor de código de barras em um armazém."
              width="1120"
              height="630"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about-copy">
            <p className="section-label">Sobre a Bluelt</p>
            <h2 id="about-title">
              Software para o trabalho de quem opera
              <span className="accent">.</span>
            </h2>
            <p>
              Somos uma empresa de tecnologia de {site.location}. Desenvolvemos
              soluções para compras, estoque, gestão financeira e análise de
              dados.
            </p>
            <p>
              Criamos o ODP para colocar os dados da operação a serviço de quem
              planeja compras e reposição.
            </p>
            <a className="text-link" href="#contact">
              Fale com a Bluelt <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <ClientsSection />
      </div>
    </section>
  );
}
