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
  "Oro 18K",
  "Plata 925",
  "Acero",
  "Cuero",
  "Silicona",
  "Acrílico",
] as const;
const PRICE_OPTIONS = ["Con precio visible", "Bajo cotización"] as const;

interface QuickPill {
  id: string;
  label: string;
  predicate: (p: Product) => boolean;
}

const QUICK_PILLS_BY_MODE: Record<CatalogMode, QuickPill[]> = {
  all: [
    { id: "all", label: "Todos", predicate: () => true },
    { id: "watches", label: "Relojes CURREN", predicate: (p) => p.category === "Reloj" },
    {
      id: "gold-b",
      label: "Manillas Oro 18K",
      predicate: (p) =>
        p.category === "Manilla" &&
        (p.metal === "Oro 18K" || p.metal === "Oro 18K y Plata 925"),
    },
    {
      id: "silver-b",
      label: "Manillas Plata 925",
      predicate: (p) =>
        p.category === "Manilla" &&
        (p.metal === "Plata 925" || p.metal === "Oro 18K y Plata 925"),
    },
    { id: "acc", label: "Accesorios", predicate: (p) => p.category === "Accesorio" },
    {
      id: "combos",
      label: "Combos regalo",
      predicate: (p) => p.subcategory === "Combos de regalo",
    },
  ],
  bracelets: [
    { id: "all", label: "Todas", predicate: () => true },
    { id: "gold", label: "Oro 18K", predicate: (p) => p.metal === "Oro 18K" },
    { id: "silver", label: "Plata 925", predicate: (p) => p.metal === "Plata 925" },
    { id: "mix", label: "Oro 18K + Plata 925", predicate: (p) => p.metal === "Oro 18K y Plata 925" },
  ],
  watches: [
    { id: "all", label: "Todos CURREN", predicate: () => true },
    {
      id: "steel",
      label: "Pulso acero",
      predicate: (p) => p.material.toLowerCase().includes("acero"),
    },
    {
      id: "leather",
      label: "Correa cuero",
      predicate: (p) => p.material.toLowerCase().includes("cuero"),
    },
    {
      id: "silicone",
      label: "Deportivo silicona",
      predicate: (p) => p.material.toLowerCase().includes("silicona"),
    },
  ],
  accessories: [
    { id: "all", label: "Todos", predicate: () => true },
    { id: "gold", label: "Oro 18K", predicate: (p) => p.metal === "Oro 18K" },
    { id: "silver", label: "Plata 925", predicate: (p) => p.metal === "Plata 925" },
    {
      id: "combos",
      label: "Combos regalo",
      predicate: (p) => p.subcategory === "Combos de regalo",
    },
    {
      id: "care",
      label: "Estuches y cuidado",
      predicate: (p) => p.subcategory === "Accesorios de cuidado",
    },
  ],
};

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
  const [quickPill, setQuickPill] = useState<string>("all");

  useEffect(() => {
    setActive([]);
    setQuery("");
    setSort("Relevancia");
    setQuickPill("all");
  }, [mode]);

  const pills = QUICK_PILLS_BY_MODE[mode];
  const activeQuickPill = pills.find((item) => item.id === quickPill) ?? pills[0];

  const pool = PRODUCTS.filter((p) => {
    if (mode === "all") return true;
    if (mode === "watches") return p.category === "Reloj";
    if (mode === "bracelets") return p.category === "Manilla";
    return p.category === "Accesorio";
  });

  const visible = pool
    .filter((p) => {
      if (!activeQuickPill.predicate(p)) return false;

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
          if (m === "Oro 18K") {
            return p.metal === "Oro 18K" || p.metal === "Oro 18K y Plata 925";
          }
          if (m === "Plata 925") {
            return p.metal === "Plata 925" || p.metal === "Oro 18K y Plata 925";
          }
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
      eyebrow: "COLECCIÓN COMPLETA · AUREO",
      title: "El catálogo AUREO",
      text: "Relojes CURREN, manillas en oro 18K y plata ley 925 certificados, accesorios y combos listos para pedir por WhatsApp.",
    },
    watches: {
      eyebrow: "RELOJERÍA CURREN ORIGINAL",
      title: "Relojes CURREN",
      text: "24 referencias CURREN con fotos reales de sus variantes en acero inoxidable, cuero y silicona. Elige tu color favorito y pídelo por WhatsApp.",
    },
    bracelets: {
      eyebrow: "ORO 18K Y PLATA 925 · 100% CERTIFICADOS",
      title: "Manillas en Oro 18K y Plata 925",
      text: "Tejidas a mano con balines y dijes 100% certificados en oro 18K o plata ley 925. Cada compra incluye tarjeta física de autenticidad.",
    },
    accessories: {
      eyebrow: "ACCESORIOS CERTIFICADOS Y COMBOS",
      title: "Accesorios en Oro, Plata y Boutique",
      text: "Cadenas, anillos, aretes, dijes y combos en oro 18K y plata ley 925 100% certificados con tarjeta física oficial.",
    },
  }[mode];

  const filterGroups = [
    ...(mode === "all" ? [{ title: "Categoría", options: [...CATEGORY_OPTIONS] }] : []),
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
            placeholder="Busca CURREN, oro 18K, plata 925, cadenas, silicona o referencias..."
          />
          <kbd>Ctrl K</kbd>
        </label>

        <div className="quick-filter-rail" role="tablist" aria-label="Filtros rápidos">
          {pills.map((pill) => (
            <button
              key={pill.id}
              type="button"
              role="tab"
              aria-selected={quickPill === pill.id}
              className={quickPill === pill.id ? "active" : ""}
              onClick={() => setQuickPill(pill.id)}
            >
              {pill.label}
            </button>
          ))}
        </div>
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
                <Icon name="sliders" size={16} /> Filtros
                {active.length > 0 && ` (${active.length})`}
              </button>
              <label>
                Ordenar{" "}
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
              <p>Prueba con otro metal, color, material o referencia.</p>
              <button
                type="button"
                className="btn dark-btn"
                onClick={() => {
                  setQuery("");
                  setActive([]);
                  setQuickPill("all");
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
