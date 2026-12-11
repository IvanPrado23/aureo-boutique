import { useEffect, useState } from "react";
import { GoldCertificateBanner } from "../components/GoldCertificateBanner";
import { Icon } from "../components/Icon";
import { ProductCard } from "../components/ProductCard";
import { PRODUCTS } from "../data/products";
import type { CatalogMode, Product } from "../types";
import { matchesProduct } from "../utils/search";

interface CatalogPageProps {
  mode: CatalogMode;
  favorites: number[];
  toggleFavorite: (id: number) => void;
  openProduct: (p: Product) => void;
  onAddToOrder: (p: Product) => void;
}

const CATEGORY_OPTIONS = ["Relojes", "Manillas", "Accesorios"] as const;
const MATERIAL_OPTIONS = [
  "Acero",
  "Cuero",
  "Silicona",
  "Oro 18K",
  "Acrílico",
  "Oro laminado",
] as const;
const PRICE_OPTIONS = ["Con precio visible", "Bajo cotización"] as const;

export function CatalogPage({
  mode,
  favorites,
  toggleFavorite,
  openProduct,
  onAddToOrder,
}: CatalogPageProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Relevancia");
  const [active, setActive] = useState<string[]>([]);

  useEffect(() => {
    setActive([]);
    setQuery("");
    setSort("Relevancia");
  }, [mode]);

  const pool = PRODUCTS.filter((p) => {
    if (mode === "all") return true;
    if (mode === "watches") return p.category === "Reloj";
    if (mode === "bracelets") return p.category === "Manilla";
    return p.category === "Accesorio";
  });

  const visible = pool
    .filter((p) => {
      const selectedCategories = active.filter((x) =>
        (CATEGORY_OPTIONS as readonly string[]).includes(x),
      );
      const selectedMaterials = active.filter((x) =>
        (MATERIAL_OPTIONS as readonly string[]).includes(x),
      );
      const selectedPriceModes = active.filter((x) =>
        (PRICE_OPTIONS as readonly string[]).includes(x),
      );

      const categoryLabel =
        p.category === "Reloj"
          ? "Relojes"
          : p.category === "Manilla"
            ? "Manillas"
            : "Accesorios";

      const matchesCategory =
        !selectedCategories.length || selectedCategories.includes(categoryLabel);

      const matchesMaterial =
        !selectedMaterials.length ||
        selectedMaterials.some((m) => {
          if (m === "Oro 18K") return p.material.includes("18K") && !p.material.includes("laminado");
          if (m === "Oro laminado") return p.material.toLowerCase().includes("laminado");
          return p.material.toLowerCase().includes(m.toLowerCase());
        });

      const matchesPrice =
        !selectedPriceModes.length ||
        selectedPriceModes.some((pm) =>
          pm === "Con precio visible" ? p.priceAmount !== null : p.priceAmount === null,
        );

      return matchesProduct(p, query) && matchesCategory && matchesMaterial && matchesPrice;
    })
    .sort((a, b) => {
      if (sort === "Más recientes") return b.id - a.id;
      if (sort.startsWith("Precio:")) {
        if (a.priceAmount === null) return b.priceAmount === null ? 0 : 1;
        if (b.priceAmount === null) return -1;
        return sort === "Precio: menor"
          ? a.priceAmount - b.priceAmount
          : b.priceAmount - a.priceAmount;
      }
      return 0;
    });

  const toggleFilter = (value: string) => {
    setActive((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  };

  const heroMeta = {
    all: {
      eyebrow: "COLECCIÓN COMPLETA",
      title: "El catálogo AUREO",
      text: "Relojes, manillas en oro 18K y accesorios listos para pedir directamente por WhatsApp.",
    },
    watches: {
      eyebrow: "RELOJERÍA CURREN ORIGINAL",
      title: "Relojes CURREN",
      text: "24 referencias CURREN con fotos reales de sus variantes en acero inoxidable, cuero y silicona. Selecciona tu color favorito y pídelo por WhatsApp.",
    },
    bracelets: {
      eyebrow: "ORO 18K · 100% CERTIFICADO",
      title: "Manillas 18K Certificadas",
      text: "Tejidas a mano con balines y dijes en oro 18K 100% certificado. Cada compra incluye la tarjeta física oficial de AUREO que avala su autenticidad.",
    },
    accessories: {
      eyebrow: "ACCESORIOS DE ORO · 100% CERTIFICADOS",
      title: "Accesorios de Oro y Boutique",
      text: "Cadenas, anillos, aretes, dijes y sets con oro 100% certificado. Al comprar tus piezas en oro te entregamos la tarjeta física que avala su autenticidad.",
    },
  }[mode];

  const filterGroups = [
    ...(mode === "all"
      ? [{ title: "Categoría", options: [...CATEGORY_OPTIONS] }]
      : []),
    { title: "Material", options: [...MATERIAL_OPTIONS] },
    { title: "Modalidad de precio", options: [...PRICE_OPTIONS] },
  ];

  return (
    <main className="catalog-page">
      <div className="catalog-hero">
        <span className="eyebrow">{heroMeta.eyebrow}</span>
        <h1>{heroMeta.title}</h1>
        <p>{heroMeta.text}</p>
        <label className="catalog-search">
          <Icon name="search" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca relojes, manillas, cadenas, anillos, colores o referencias..."
          />
          <kbd>Ctrl K</kbd>
        </label>
      </div>

      {(mode === "bracelets" || mode === "accessories") && (
        <div className="catalog-cert-wrap">
          <GoldCertificateBanner
            variant="banner"
            context={mode === "bracelets" ? "bracelets" : "accessories"}
          />
        </div>
      )}

      <div className="catalog-layout">
        <aside className={filtersOpen ? "filters open" : "filters"}>
          <div className="filter-head">
            <h3>Filtrar colección</h3>
            <button type="button" onClick={() => setFiltersOpen(false)} aria-label="Cerrar filtros">
              <Icon name="close" />
            </button>
          </div>

          {filterGroups.map((group) => (
            <div className="filter-group" key={group.title}>
              <button
                type="button"
                onClick={(e) => {
                  const options = e.currentTarget.nextElementSibling as HTMLElement | null;
                  if (options) options.hidden = !options.hidden;
                }}
              >
                <span>{group.title}</span>
                <Icon name="chevron" size={16} />
              </button>
              <div className="filter-options">
                {group.options.map((option) => (
                  <label key={option}>
                    <input
                      type="checkbox"
                      checked={active.includes(option)}
                      onChange={() => toggleFilter(option)}
                    />
                    <span />
                    {option}
                  </label>
                ))}
              </div>
            </div>
          ))}

          <button
            type="button"
            className="btn dark-btn apply-filter"
            onClick={() => setFiltersOpen(false)}
          >
            Ver {visible.length} resultados
          </button>
        </aside>

        <section className="results">
          <div className="results-top">
            <span>
              <b>{visible.length}</b> piezas encontradas
            </span>
            <div>
              <button
                type="button"
                className="mobile-filter"
                onClick={() => setFiltersOpen(true)}
              >
                <Icon name="sliders" /> Filtros
              </button>
              <label>
                Ordenar por{" "}
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option>Relevancia</option>
                  <option>Más recientes</option>
                  <option>Precio: menor</option>
                  <option>Precio: mayor</option>
                </select>
              </label>
            </div>
          </div>

          {active.length > 0 && (
            <div className="chips">
              {active.map((chip) => (
                <button type="button" key={chip} onClick={() => toggleFilter(chip)}>
                  {chip} <Icon name="close" size={13} />
                </button>
              ))}
              <button type="button" className="clear" onClick={() => setActive([])}>
                Limpiar todo
              </button>
            </div>
          )}

          {visible.length ? (
            <div className="product-grid">
              {visible.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  favorite={favorites.includes(p.id)}
                  onFavorite={() => toggleFavorite(p.id)}
                  onOpen={() => openProduct(p)}
                  onAddToOrder={() => onAddToOrder(p)}
                />
              ))}
            </div>
          ) : (
            <div className="empty">
              <Icon name="search" size={40} />
              <h2>No encontramos coincidencias</h2>
              <p>Prueba con otro color, material o referencia.</p>
              <button
                type="button"
                className="btn dark-btn"
                onClick={() => {
                  setQuery("");
                  setActive([]);
                }}
              >
                Limpiar búsqueda
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
