import { benefits } from "../../data/institutional";

export function BenefitsSection() {
  return (
    <section
      id="beneficios"
      className="benefits section-space"
      aria-labelledby="benefits-title"
    >
      <div className="site-container benefits-grid">
        <div id="custo">
          <p className="section-label">Benefícios operacionais</p>
          <h2 id="benefits-title">
            Mais clareza na rotina de gestão<span className="accent">.</span>
          </h2>
          <p>
            Entenda o que precisa de atenção antes de comprar, repor ou
            distribuir.
          </p>
        </div>
        <dl id="resultados" className="benefit-list">
          {benefits.map(({ title, description }) => (
            <div key={title}>
              <dt>
                <span aria-hidden="true">↗</span>
                {title}
              </dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
