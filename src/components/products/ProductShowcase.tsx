import { useState } from "react";
import type { Product } from "../../data/products";
import { ProductPreview } from "./ProductPreview";

export function ProductShowcase({ product }: { product: Product }) {
  const [active, setActive] = useState(0);

  return (
    <div className="product-showcase">
      <div className="product-copy">
        <p className="product-category">{product.category}</p>
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <a className="text-link" href="#contact">
          Solicitar demonstração <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="product-preview">
        <div className="preview-header">
          <p>{product.name}</p>
          <fieldset className="preview-controls">
            <legend className="sr-only">Recursos de {product.name}</legend>
            {product.features.map(({ name }, index) => (
              <button
                key={name}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                {name}
              </button>
            ))}
          </fieldset>
        </div>
        <ProductPreview product={product} active={active} />
        <p className="preview-detail" aria-live="polite">
          {product.features[active].description}
        </p>
      </div>
    </div>
  );
}
