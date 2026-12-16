import { clients, segments } from "../../data/institutional";

export function ClientsSection() {
  return (
    <section
      id="depoimentos"
      className="about-clients"
      aria-labelledby="clients-title"
    >
      <h3 id="clients-title">Empresas que usam Bluelt</h3>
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
        <h4>Segmentos atendidos</h4>
        <ul>
          {segments.map((segment) => (
            <li key={segment}>{segment}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
