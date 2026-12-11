import { useEffect, useState } from "react";
import { PRODUCTS } from "../data/products";
import type { Page, Product } from "../types";
import { matchesProduct } from "../utils/search";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

interface SearchOverlayProps {
  close: () => void;
  openProduct: (p: Product) => void;
  navigate: (p: Page) => void;
}

export function SearchOverlay({ close, openProduct, navigate }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const results = PRODUCTS.filter((p) => matchesProduct(p, query)).slice(0, 6);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return (
    <div className="search-overlay" onClick={close} role="dialog" aria-modal="true" aria-label="Buscador">
      <div className="search-panel" onClick={(e) => e.stopPropagation()}>
        <div className="search-top">
          <Logo onClick={() => { navigate("home"); close(); }} />
          <button type="button" onClick={close} aria-label="Cerrar buscador">
            <Icon name="close" />
          </button>
        </div>

        <label>
          <Icon name="search" size={26} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca relojes, manillas 18K, cadenas, anillos o referencias..."
          />
        </label>

        <div className="search-content">
          {query.trim() ? (
            <>
              <span>RESULTADOS ({results.length})</span>
              {!results.length && (
                <p>No encontramos coincidencias. Prueba con otro nombre, material o referencia.</p>
              )}
              {results.map((p) => (
                <button
                  type="button"
                  onClick={() => {
                    openProduct(p);
                    close();
                  }}
                  key={p.id}
                >
                  <img src={p.image} alt={p.name} />
                  <span>
                    <b>{p.name}</b>
                    <small>
                      {p.category} · {p.ref} · {p.priceLabel}
                    </small>
                  </span>
                  <Icon name="arrow" />
                </button>
              ))}
            </>
          ) : (
            <>
              <span>BÚSQUEDAS SUGERIDAS</span>
              {["CURREN", "Oro 18K", "Plata 925", "8355", "Silicona", "Combo"].map((term) => (
                <button
                  type="button"
                  className="suggestion"
                  onClick={() => setQuery(term)}
                  key={term}
                >
                  <Icon name="search" size={16} />
                  {term}
                </button>
              ))}
              <div className="quick-categories">
                <button
                  type="button"
                  onClick={() => {
                    navigate("watches");
                    close();
                  }}
                >
                  Relojes <Icon name="arrow" size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate("bracelets");
                    close();
                  }}
                >
                  Manillas 18K <Icon name="arrow" size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate("accessories");
                    close();
                  }}
                >
                  Accesorios <Icon name="arrow" size={16} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
