import { type KeyboardEvent, useState } from "react";
import { products } from "../../data/products";
import { ProductShowcase } from "../products/ProductShowcase";

export function SolutionsSection() {
  const [selected, setSelected] = useState(0);

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = products.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowLeft":
        next = index === 0 ? last : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    setSelected(next);
    event.currentTarget.parentElement
      ?.querySelectorAll("button")
      [next]?.focus();
  }

  return (
    <section
      id="services"
      className="solutions section-space"
      aria-labelledby="solutions-title"
    >
      <div className="site-container">
        <div className="section-intro">
          <div>
            <p className="section-label">Soluções Bluelt</p>
            <h2 id="solutions-title">
              Tecnologia para gerir
              <br className="desktop-break" /> a operação
              <span className="accent">.</span>
            </h2>
          </div>
          <p>
            Explore como cada solução ajuda a organizar compras, estoque,
            indicadores e finanças.
          </p>
        </div>
        <div
          className="product-tabs"
          role="tablist"
          aria-label="Produtos Bluelt"
        >
          {products.map((product, index) => (
            <button
              id={`${product.id}-tab`}
              key={product.id}
              type="button"
              role="tab"
              aria-selected={index === selected}
              aria-controls={`${product.id}-panel`}
              tabIndex={index === selected ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={(event) => onTabKey(event, index)}
            >
              <span>{product.name}</span>
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        {products.map((product, index) => (
          <div
            id={`${product.id}-panel`}
            key={product.id}
            role="tabpanel"
            aria-labelledby={`${product.id}-tab`}
            hidden={index !== selected}
            tabIndex={0}
          >
            {index === selected && <ProductShowcase product={product} />}
          </div>
        ))}
      </div>
    </section>
  );
}
