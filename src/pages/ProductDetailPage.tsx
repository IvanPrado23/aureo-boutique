import { useRef, useState } from "react";
import type { TouchEvent } from "react";
import { GoldCertificateBanner } from "../components/GoldCertificateBanner";
import { Icon } from "../components/Icon";
import { ImageLightbox } from "../components/ImageLightbox";
import { ProductCard } from "../components/ProductCard";
import { SectionTitle } from "../components/SectionTitle";
import { STORE_CONFIG } from "../config/store";
import { PRODUCTS } from "../data/products";
import type { Page, Product, SizeGuideTab } from "../types";
import { buildSingleProductMessage, buildWhatsAppUrl } from "../utils/whatsapp";

interface ProductDetailPageProps {
  product: Product;
  favorite: boolean;
  favorites: number[];
  toggleFavorite: (id: number) => void;
  navigate: (p: Page) => void;
  openProduct: (p: Product) => void;
  openSizeGuide: (tab: SizeGuideTab) => void;
  onAddToOrder: (
    product: Product,
    option?: string,
    quantity?: number,
    imageOverride?: string,
  ) => void;
}

export function ProductDetailPage({
  product,
  favorite,
  favorites,
  toggleFavorite,
  navigate,
  openProduct,
  openSizeGuide,
  onAddToOrder,
}: ProductDetailPageProps) {
  const hasSyncedVariants = Boolean(product.variants && product.variants.length > 1);
  const [imageIndex, setImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(product.options?.[0]);
  const [quantity, setQuantity] = useState(1);
  const touchStartX = useRef<number | null>(null);

  const categoryPage: Page =
    product.category === "Reloj"
      ? "watches"
      : product.category === "Manilla"
        ? "bracelets"
        : "accessories";

  const categoryPlural =
    product.category === "Reloj"
      ? "Relojes CURREN"
      : product.category === "Manilla"
        ? "Manillas"
        : "Accesorios";

  const sizeGuideTab: SizeGuideTab =
    product.category === "Reloj"
      ? "watches"
      : product.subcategory === "Cadenas"
        ? "chains"
        : "bracelets";

  const activeImage = product.gallery[imageIndex] ?? product.image;
  const activeVariantLabel = product.variants?.[imageIndex]?.label;
  const certMetal: "gold" | "silver" | "both" | null =
    product.metal === "Plata 925"
      ? "silver"
      : product.metal === "Oro 18K"
        ? "gold"
        : product.metal === "Oro 18K y Plata 925"
          ? "both"
          : null;

  const handleSelectImage = (index: number) => {
    const wrapped = (index + product.gallery.length) % product.gallery.length;
    setImageIndex(wrapped);
    if (hasSyncedVariants && product.variants?.[wrapped]) {
      setSelectedOption(product.variants[wrapped].label);
    }
  };

  const handleSelectOption = (opt: string) => {
    setSelectedOption(opt);
    if (hasSyncedVariants && product.variants) {
      const idx = product.variants.findIndex((v) => v.label === opt);
      if (idx >= 0) setImageIndex(idx);
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || product.gallery.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      handleSelectImage(delta < 0 ? imageIndex + 1 : imageIndex - 1);
    }
    touchStartX.current = null;
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    buildSingleProductMessage(product, { selectedOption, quantity }),
  );

  const related = PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id,
  ).slice(0, 3);

  return (
    <main className="detail-page">
      <div className="breadcrumbs">
        <button type="button" onClick={() => navigate("home")}>
          Inicio
        </button>{" "}
        /{" "}
        <button type="button" onClick={() => navigate(categoryPage)}>
          {categoryPlural}
        </button>{" "}
        / <span>{product.name}</span>
      </div>

      <div className="detail-grid">
        <div className="gallery">
          <div
            className="main-image"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={activeImage}
              alt={activeVariantLabel ? `${product.name} — ${activeVariantLabel}` : product.name}
            />
            {product.gallery.length > 1 && (
              <>
                <button
                  type="button"
                  className="gallery-nav gallery-nav--prev"
                  onClick={() => handleSelectImage(imageIndex - 1)}
                  aria-label="Foto anterior"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="gallery-nav gallery-nav--next"
                  onClick={() => handleSelectImage(imageIndex + 1)}
                  aria-label="Foto siguiente"
                >
                  ›
                </button>
                <span className="gallery-counter">
                  {imageIndex + 1} / {product.gallery.length}
                </span>
              </>
            )}
            <button
              type="button"
              className="zoom-badge"
              onClick={() => setLightboxOpen(true)}
              aria-label="Ampliar fotografía"
            >
              <Icon name="zoom" size={14} /> AMPLIAR
            </button>
          </div>

          {activeVariantLabel && (
            <p className="active-variant-caption">
              Vista seleccionada: <b>{activeVariantLabel}</b>
            </p>
          )}

          {product.gallery.length > 1 && (
            <div className="thumbnails">
              {product.gallery.map((img, i) => (
                <button
                  type="button"
                  className={imageIndex === i ? "active" : ""}
                  onClick={() => handleSelectImage(i)}
                  key={`${img}-${i}`}
                  title={product.variants?.[i]?.label ?? `Vista ${i + 1}`}
                  aria-label={product.variants?.[i]?.label ?? `Ver imagen ${i + 1}`}
                >
                  <img
                    src={img}
                    alt={product.variants?.[i]?.label ?? `Vista ${i + 1} de ${product.name}`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <span className="eyebrow">
            {(product.brand ?? product.metal ?? product.category).toUpperCase()} ·{" "}
            {product.subcategory.toUpperCase()}
          </span>
          <h1>{product.name}</h1>
          <p className="ref">Referencia {product.ref}</p>
          <p className="lead">{product.description}</p>
          <h3>{product.priceLabel}</h3>

          <div className="availability">
            <i />
            <span>
              <b>Pedido directo por WhatsApp</b>
              Sin pasarela de pagos en línea. Pagas por Nequi, Daviplata, Bancolombia o
              contraentrega al confirmar con tu asesor.
            </span>
          </div>

          {certMetal && <GoldCertificateBanner variant="card" metal={certMetal} />}

          {product.options && product.options.length > 0 && (
            <div className="option-selector">
              <div className="option-head">
                <span className="option-label">{product.optionLabel ?? "Opción"}</span>
                <button
                  type="button"
                  className="size-guide-trigger"
                  onClick={() => openSizeGuide(sizeGuideTab)}
                >
                  <Icon name="ruler" size={14} /> Guía de tallas
                </button>
              </div>
              <div className="option-pills">
                {product.options.map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    className={selectedOption === opt ? "active" : ""}
                    onClick={() => handleSelectOption(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="detail-qty-row">
            <span>Cantidad</span>
            <div className="qty-stepper">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Disminuir cantidad"
              >
                <Icon name="minus" size={14} />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Aumentar cantidad"
              >
                <Icon name="plus" size={14} />
              </button>
            </div>
          </div>

          <dl>
            {product.specs && product.specs.length > 0 ? (
              product.specs.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))
            ) : (
              <>
                <div>
                  <dt>Materiales</dt>
                  <dd>{product.material}</dd>
                </div>
                <div>
                  <dt>Color</dt>
                  <dd>{product.color}</dd>
                </div>
                <div>
                  <dt>Entrega</dt>
                  <dd>Envíos a toda Colombia · Domicilio coordinado</dd>
                </div>
              </>
            )}
          </dl>

          <button
            type="button"
            className="btn dark-btn full"
            onClick={() => onAddToOrder(product, selectedOption, quantity, activeImage)}
          >
            <Icon name="bag" size={18} /> Añadir a la bolsa de pedido
          </button>

          <a
            className="btn gold-btn full"
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={18} /> Pedir esta pieza por WhatsApp
          </a>

          {product.category === "Manilla" && (
            <button
              type="button"
              className="btn outline-dark full"
              onClick={() => navigate("designer")}
            >
              Personalizar en Oro 18K o Plata 925
            </button>
          )}

          <button
            type="button"
            className={`save-button ${favorite ? "active" : ""}`}
            onClick={() => toggleFavorite(product.id)}
          >
            <Icon name="heart" size={18} />
            {favorite ? "Guardado en favoritos" : "Guardar en favoritos"}
          </button>

          <p className="fine-print">{STORE_CONFIG.paymentNotice}</p>
        </div>
      </div>

      <section className="detail-content">
        <div>
          <span className="eyebrow">LOS DETALLES</span>
          <h2>Hecho para acompañarte</h2>
        </div>
        <div>
          <h3>Presentación y respaldo</h3>
          <p>
            {product.brand === "CURREN"
              ? "Cada reloj CURREN se entrega verificado en su estuche original de presentación. Al confirmar tu pedido por WhatsApp podemos enviarte foto o video real de la variante elegida antes del despacho."
              : certMetal
                ? "Todas nuestras manillas y accesorios en oro 18K y plata ley 925 están elaborados con material 100% certificado. Con tu compra entregamos la tarjeta física oficial de AUREO que avala la autenticidad del material, junto con empaque de presentación."
                : "Cada pieza pasa por verificación de acabados antes de su despacho. Al confirmar tu pedido por WhatsApp te enviamos fotos reales o video de la pieza si lo deseas."}
          </p>
          <h3>Cuidados recomendados</h3>
          <p>{product.careNote}</p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="related-section">
          <SectionTitle
            eyebrow="TAMBIÉN TE PUEDE INTERESAR"
            title={`Más en ${categoryPlural}`}
            action={
              <button
                type="button"
                className="text-link dark"
                onClick={() => navigate(categoryPage)}
              >
                Ver toda la línea <Icon name="arrow" size={16} />
              </button>
            }
          />
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                favorite={favorites.includes(item.id)}
                onFavorite={() => toggleFavorite(item.id)}
                onOpen={() => openProduct(item)}
                onAddToOrder={() => onAddToOrder(item)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Sticky mobile quick-order bar above bottom nav */}
      <div className="mobile-sticky-cta">
        <div className="mobile-sticky-meta">
          <strong>{product.name}</strong>
          <span>{product.priceLabel}</span>
        </div>
        <button
          type="button"
          className="btn dark-btn"
          onClick={() => onAddToOrder(product, selectedOption, quantity, activeImage)}
        >
          <Icon name="bag" size={15} /> Añadir
        </button>
        <a
          className="btn gold-btn"
          href={directWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="whatsapp" size={15} /> Pedir
        </a>
      </div>

      {lightboxOpen && (
        <ImageLightbox
          src={activeImage}
          alt={activeVariantLabel ? `${product.name} — ${activeVariantLabel}` : product.name}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </main>
  );
}
