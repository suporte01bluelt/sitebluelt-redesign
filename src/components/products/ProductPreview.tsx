import type { Product } from "../../data/products";

const procurement = [
  "Materiais de manutenção",
  "Itens de reposição",
  "Insumos operacionais",
];
const dashboard = [
  { period: "Jan", overall: 42, area: 51 },
  { period: "Fev", overall: 57, area: 43 },
  { period: "Mar", overall: 51, area: 62 },
  { period: "Abr", overall: 74, area: 55 },
  { period: "Mai", overall: 63, area: 78 },
  { period: "Jun", overall: 86, area: 68 },
];

export function ProductPreview({
  product,
  active,
}: { product: Product; active: number }) {
  if (product.id === "odp") {
    return (
      <figure className="preview-figure">
        <div className="odp-screenshot" data-feature={active}>
          <img
            src="/assets/analise-compra.png"
            width="1891"
            height="767"
            loading="lazy"
            decoding="async"
            alt="Tela de demonstração do ODP com colunas de previsão de demanda, estoque disponível e quantidade de compra."
          />
          <span className="screenshot-highlight" aria-hidden="true" />
        </div>
        <figcaption>
          Tela de demonstração do ODP{" "}
          <a href="/assets/analise-compra.png" target="_blank" rel="noreferrer">
            Ampliar imagem ↗
          </a>
        </figcaption>
      </figure>
    );
  }

  if (product.id === "pom") {
    return (
      <figure className="preview-figure">
        <div className="preview-board">
          {product.features.map(({ name }, index) => (
            <div key={name} data-highlighted={active === index}>
              <strong>{name}</strong>
              <span>{procurement[index]}</span>
            </div>
          ))}
        </div>
        <figcaption>Exemplo ilustrativo de etapas de compra</figcaption>
      </figure>
    );
  }

  if (product.id === "bi") {
    return (
      <figure className="preview-figure">
        <div className="preview-chart" aria-hidden="true">
          {dashboard.map(({ period, overall, area }) => {
            const value = active === 0 ? overall : area;
            return (
              <div key={period}>
                <meter
                  min={0}
                  max={100}
                  value={value}
                  style={{ height: `${value}%` }}
                />
                <span>{period}</span>
              </div>
            );
          })}
        </div>
        <figcaption>
          {active === 0 ? "Painel geral" : "Painel por área"} · gráfico
          ilustrativo, sem dados reais
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="preview-figure">
      <dl className="preview-finance">
        <div>
          <dt>{active === 0 ? "Entradas" : "Receitas"}</dt>
          <dd>R$ 12.000</dd>
        </div>
        <div>
          <dt>{active === 0 ? "Saídas" : "Custos e despesas"}</dt>
          <dd>R$ 8.000</dd>
        </div>
        <div>
          <dt>{active === 0 ? "Saldo" : "Resultado do período"}</dt>
          <dd>R$ 4.000</dd>
        </div>
      </dl>
      <figcaption>Valores fictícios para demonstração</figcaption>
    </figure>
  );
}
