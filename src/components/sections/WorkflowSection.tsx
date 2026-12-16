import { workflow } from "../../data/institutional";

export function WorkflowSection() {
  return (
    <section
      id="solucao"
      className="workflow section-space"
      aria-labelledby="workflow-title"
    >
      <div className="site-container">
        <div className="section-intro">
          <div>
            <p className="section-label">Como funciona</p>
            <h2 id="workflow-title">
              Do estoque à decisão
              <br className="desktop-break" /> de compra
              <span className="accent">.</span>
            </h2>
          </div>
          <p>
            Veja como o ODP usa dados da operação para apoiar o planejamento de
            estoque.
          </p>
        </div>
        <ol className="workflow-list">
          {workflow.map(({ label, title, description }) => (
            <li key={label}>
              <span className="workflow-node" aria-hidden="true" />
              <p className="workflow-label">{label}</p>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
