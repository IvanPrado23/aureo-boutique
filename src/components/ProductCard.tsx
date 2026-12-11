import type { Product } from "../types";
import { Icon } from "./Icon";

interface ProductCardProps {
  product: Product;
  favorite: boolean;
  onFavorite: () => void;
  onOpen: () => void;
  onAddToOrder: () => void;
}

export function ProductCard({
  product,
  favorite,
  onFavorite,
  onOpen,
  onAddToOrder,
}: ProductCardProps) {
  const variantCount = product.variants?.length ?? 0;
  const isCertifiedGold =
    product.category === "Manilla" ||
    (product.category === "Accesorio" && product.material.includes("18K"));

  return (
    <article className="product-card">
      <div
        className="product-image"
        onClick={onOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
      >
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.tag && <span className="tag">{product.tag}</span>}
        {variantCount > 1 && (
          <span className="variant-badge">{variantCount} variantes</span>
        )}
        {isCertifiedGold && (
          <span className="cert-badge">
            <Icon name="shield" size={12} /> 100% Certificado
          </span>
        )}
        <button
          type="button"
          className={`card-heart ${favorite ? "active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onFavorite();
          }}
          aria-label={favorite ? "Quitar de favoritos" : "Guardar en favoritos"}
        >
          <Icon name="heart" size={18} />
        </button>
      </div>

      <div className="product-copy">
        <button type="button" className="product-copy-main" onClick={onOpen}>
          <span>
            {product.brand ? `${product.brand} · ` : `${product.category} · `}
            {product.subcategory}
          </span>
          <h3>{product.name}</h3>
          <p>{product.material}</p>
          <b>{product.priceLabel}</b>
        </button>

        <div className="product-card-actions">
          <button type="button" className="card-detail-link" onClick={onOpen}>
            Ver detalles <Icon name="arrow" size={14} />
          </button>
          <button
            type="button"
            className="card-add-btn"
            onClick={onAddToOrder}
            title="Añadir a la bolsa de pedido por WhatsApp"
          >
            <Icon name="plus" size={13} /> Pedir
          </button>
        </div>
      </div>
    </article>
  );
}
