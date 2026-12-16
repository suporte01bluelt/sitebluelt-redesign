import { clients, segments } from "../../data/institutional";

export function ClientsSection() {
  return (
    <section
      id="depoimentos"
      className="clients section-space"
      aria-labelledby="clients-title"
    >
      <div className="site-container">
        <div className="section-intro">
          <div>
            <p className="section-label">Clientes</p>
            <h2 id="clients-title">
              Empresas que usam Bluelt<span className="accent">.</span>
            </h2>
          </div>
        </div>
        <ul className="client-list">
          {clients.map(({ name, image }) => (
            <li key={name}>
              <img
                src={`/assets/clientes/${image}`}
                alt={name}
                width="132"
                height="60"
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
        <div id="segmentos" className="segments">
          <h3>Segmentos atendidos</h3>
          <ul>
            {segments.map((segment) => (
              <li key={segment}>{segment}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
