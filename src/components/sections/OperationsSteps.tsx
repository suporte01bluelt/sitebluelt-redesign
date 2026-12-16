const steps = [
  {
    id: "gestao-de-compras",
    label: "Gestão de compras",
    title: "Da requisição à ordem de compra",
    description:
      "Veja no P.O. o que ainda depende de decisão e o que já seguiu para compra.",
    details: [
      {
        title: "Requisições",
        description: "Identifique quais solicitações ainda aguardam aprovação.",
      },
      {
        title: "Cotações e pedidos",
        description:
          "Consulte as cotações e acompanhe as ordens de compra em aberto.",
      },
    ],
  },
  {
    id: "recebimento-e-conferencia",
    label: "Recebimento e conferência",
    title: "Da entrega ao registro fiscal",
    description:
      "Depois que a mercadoria chega, o P.O. dá visibilidade às etapas que ainda precisam de atenção.",
    details: [
      {
        title: "Na chegada",
        description:
          "Veja os recebimentos pendentes e os itens em conferência.",
      },
      {
        title: "Depois da conferência",
        description:
          "Acompanhe os lançamentos fiscais e consulte os recebimentos finalizados.",
      },
    ],
  },
] as const;

export function OperationsSteps() {
  return steps.map(({ id, label, title, description, details }) => (
    <section
      key={id}
      id={id}
      className="operations-step section-space"
      aria-labelledby={`${id}-title`}
    >
      <div className="site-container">
        <div className="operations-step-copy">
          <p className="section-label">{label}</p>
          <h2 id={`${id}-title`}>
            {title}
            <span className="accent">.</span>
          </h2>
          <p className="operations-step-intro">{description}</p>
          <dl className="operations-step-details">
            {details.map((detail) => (
              <div key={detail.title}>
                <dt>{detail.title}</dt>
                <dd>{detail.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  ));
}
