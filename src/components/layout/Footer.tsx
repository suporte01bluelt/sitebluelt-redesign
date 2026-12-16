import { navigation, site } from "../../config/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-grid">
          <div>
            <a
              className="brand"
              href="#home"
              aria-label="Bluelt, voltar ao início"
            >
              <img
                src={site.logo}
                alt="Bluelt"
                width="120"
                height="40"
                loading="lazy"
              />
            </a>
            <p>Tecnologia para gestão inteligente.</p>
            <address>
              {site.legalName} · CNPJ {site.taxId}
              <br />
              {site.address}
              <br />
              {site.location}
            </address>
          </div>
          <nav aria-label="Navegação do rodapé">
            <h2>Explore</h2>
            {navigation.map(({ href, label }) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </nav>
          <div>
            <h2>Atendimento</h2>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.telephone}`}>{site.phone}</a>
            <a href={site.support} target="_blank" rel="noreferrer">
              Portal de suporte ↗
            </a>
          </div>
        </div>
        <div className="footer-legal">
          <p>© {site.legalName}</p>
          <div>
            <a href={site.privacy}>Política de privacidade</a>
            <a href={site.whatsappPrivacy}>Privacidade no WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
