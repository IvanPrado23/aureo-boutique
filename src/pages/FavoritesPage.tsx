import { Icon } from "../components/Icon";
import { ProductCard } from "../components/ProductCard";
import type { Page, Product } from "../types";
import { buildFavoritesMessage, buildWhatsAppUrl } from "../utils/whatsapp";

interface FavoritesPageProps {
  items: Product[];
  toggleFavorite: (id: number) => void;
  openProduct: (p: Product) => void;
  onAddToOrder: (p: Product) => void;
  onAddAllToOrder: (items: Product[]) => void;
  navigate: (p: Page) => void;
}

export function FavoritesPage({
  items,
  toggleFavorite,
  openProduct,
  onAddToOrder,
  onAddAllToOrder,
  navigate,
}: FavoritesPageProps) {
  return (
    <main className="simple-page">
      <div className="simple-hero compact">
        <span className="eyebrow">TU SELECCIÓN GUARDADA</span>
        <h1>Favoritos</h1>
        <p>Guarda aquí tus relojes, manillas 18K y accesorios favoritos para compararlos o pedirlos después.</p>
        {items.length > 0 && (
          <div className="favorites-toolbar">
            <button
              type="button"
              className="btn dark-btn"
              onClick={() => onAddAllToOrder(items)}
            >
              <Icon name="bag" size={17} /> Añadir todo a mi bolsa ({items.length})
            </button>
            <a
              className="btn gold-btn"
              href={buildWhatsAppUrl(buildFavoritesMessage(items))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={17} /> Consultar favoritos por WhatsApp
            </a>
          </div>
        )}
      </div>

      {items.length ? (
        <div className="product-grid favorites-grid">
          {items.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              favorite
              onFavorite={() => toggleFavorite(p.id)}
              onOpen={() => openProduct(p)}
              onAddToOrder={() => onAddToOrder(p)}
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          <Icon name="heart" size={42} />
          <h2>Tu selección está vacía</h2>
          <p>
            Descubre relojes, manillas en oro 18K y accesorios, y guarda tus favoritos para
            revisarlos o pedirlos por WhatsApp cuando quieras.
          </p>
          <button type="button" className="btn dark-btn" onClick={() => navigate("catalog")}>
            Explorar catálogo
          </button>
        </div>
      )}
    </main>
  );
}
