import { site } from "../../config/site";

const demoSubject = encodeURIComponent(
  "Quero uma demonstração das soluções Bluelt",
);
const demoMessage = encodeURIComponent(
  "Olá! Gostaria de conhecer as soluções da Bluelt.",
);

export function ContactSection() {
  return (
    <section
      id="contact"
      className="contact section-space"
      aria-labelledby="contact-title"
    >
      <div className="site-container">
        <div id="demo" className="contact-panel">
          <div>
            <p className="section-label">Contato comercial</p>
            <h2 id="contact-title">
              Vamos falar sobre
              <br className="desktop-break" /> sua operação
              <span className="accent">?</span>
            </h2>
            <p>
              Conte como sua equipe trabalha. Podemos apresentar as soluções
              mais adequadas à sua rotina.
            </p>
            <div className="action-group">
              <a
                className="button button-primary"
                href={`${site.whatsapp}?text=${demoMessage}`}
                target="_blank"
                rel="noreferrer"
              >
                Conversar no WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button button-outline"
                href={`mailto:${site.email}?subject=${demoSubject}`}
              >
                Solicitar por e-mail <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <address className="contact-details">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.telephone}`}>{site.phone}</a>
            <p>{site.location}</p>
          </address>
        </div>
      </div>
    </section>
  );
}
