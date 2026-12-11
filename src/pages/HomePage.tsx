import { BraceletVisual } from "../components/BraceletVisual";
import { GoldCertificateBanner } from "../components/GoldCertificateBanner";
import { Icon } from "../components/Icon";
import { ProductCard } from "../components/ProductCard";
import { ReviewsSection } from "../components/ReviewsSection";
import { SectionTitle } from "../components/SectionTitle";
import { SocialSection } from "../components/SocialSection";
import { TrustPaymentsSection } from "../components/TrustPaymentsSection";
import { HERO_PREVIEW_PIECES } from "../data/designer";
import { COMBO_PRODUCTS, FEATURED_PRODUCTS, PRODUCT_PHOTOS } from "../data/products";
import type { Page, Product } from "../types";

interface HomePageProps {
  navigate: (p: Page) => void;
  favorites: number[];
  toggleFavorite: (id: number) => void;
  openProduct: (p: Product) => void;
  onAddToOrder: (p: Product) => void;
}

export function HomePage({
  navigate,
  favorites,
  toggleFavorite,
  openProduct,
  onAddToOrder,
}: HomePageProps) {
  return (
    <>
      <section className="hero">
        <img src={PRODUCT_PHOTOS[0]} alt="Reloj y joyería de estilo premium AUREO" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="eyebrow light">ORO 18K · PLATA 925 · RELOJERÍA CURREN</span>
          <h1>
            El lujo está en
            <br />
            <em>cada detalle.</em>
          </h1>
          <p>
            Manillas artesanales en oro 18K y plata ley 925 100% certificados con tarjeta física de
            autenticidad, accesorios y relojería CURREN original. Pide en segundos por WhatsApp.
          </p>
          <div className="button-row">
            <button type="button" className="btn light-btn" onClick={() => navigate("catalog")}>
              Explorar catálogo <Icon name="arrow" />
            </button>
            <button type="button" className="btn gold-btn" onClick={() => navigate("designer")}>
              Diseñar mi manilla
            </button>
          </div>
        </div>
        <div className="hero-index">
          <span>01</span>
          <i />
          <span>04</span>
        </div>
        <div className="hero-note">
          Pedidos directos por WhatsApp
          <br />
          <b>Oro 18K · Plata 925 · CURREN</b>
        </div>
      </section>

      <section className="intro-band">
        <span>PIEZAS CON INTENCIÓN</span>
        <p>
          Una boutique donde el oro 18K, la plata ley 925 certificada y la relojería CURREN se unen
          bajo asesoría personalizada.
        </p>
        <i>18K · 925</i>
      </section>

      <section className="section categories">
        <SectionTitle
          eyebrow="DESCUBRE AUREO"
          title="Nuestras líneas principales"
          text="Manillas en oro 18K y plata 925 certificados, relojes CURREN, accesorios y diseños a tu medida."
        />
        <div className="category-grid category-grid--four">
          <button type="button" className="category-card" onClick={() => navigate("bracelets")}>
            <img src={PRODUCT_PHOTOS[6]} alt="Manillas de oro 18K y plata 925 certificadas" />
            <span>01</span>
            <div>
              <small>ORO 18K Y PLATA 925 · CERTIFICADOS</small>
              <h3>Manillas</h3>
              <i>
                Con tarjeta de autenticidad <Icon name="arrow" size={16} />
              </i>
            </div>
          </button>

          <button type="button" className="category-card" onClick={() => navigate("watches")}>
            <img src="/images/relojes/curren-8363-bicolor-negro-oro.jpg" alt="Relojes CURREN originales" />
            <span>02</span>
            <div>
              <small>CURREN · CRONÓGRAFOS</small>
              <h3>Relojes</h3>
              <i>
                Explorar 24 referencias <Icon name="arrow" size={16} />
              </i>
            </div>
          </button>

          <button type="button" className="category-card" onClick={() => navigate("accessories")}>
            <img src={PRODUCT_PHOTOS[7]} alt="Accesorios en oro 18K y plata 925 certificados" />
            <span>03</span>
            <div>
              <small>ORO Y PLATA CERTIFICADOS</small>
              <h3>Accesorios</h3>
              <i>
                Descubrir accesorios <Icon name="arrow" size={16} />
              </i>
            </div>
          </button>

          <button type="button" className="category-card" onClick={() => navigate("designer")}>
            <div className="category-visual">
              <BraceletVisual pieces={HERO_PREVIEW_PIECES} compact />
            </div>
            <span>04</span>
            <div>
              <small>ORO 18K · PLATA 925 · MIXTA</small>
              <h3>Personalizadas</h3>
              <i>
                Ir al diseñador <Icon name="arrow" size={16} />
              </i>
            </div>
          </button>
        </div>
      </section>

      <section className="section featured">
        <SectionTitle
          eyebrow="SELECCIÓN DEL MES"
          title="Piezas que dejan huella"
          text="Agrega tus favoritas a la bolsa y envía todo tu pedido en un solo mensaje por WhatsApp."
          action={
            <button
              type="button"
              className="text-link dark"
              onClick={() => navigate("catalog")}
            >
              Ver todo el catálogo <Icon name="arrow" size={16} />
            </button>
          }
        />
        <div className="product-grid home-grid">
          {FEATURED_PRODUCTS.map((p) => (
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
      </section>

      <section className="customizer-feature">
        <div className="customizer-copy">
          <span className="eyebrow light">EL ESTUDIO AUREO · ORO 18K Y PLATA 925</span>
          <h2>
            Tu estilo.
            <br />
            Tu metal.
            <br />
            <em>Tu manilla.</em>
          </h2>
          <p>
            Elige cordón, combina balines y dijes en oro 18K, plata ley 925 o ambos. Envía tu
            composición por WhatsApp y recíbela tejida a mano con tarjeta de certificación.
          </p>
          <ol>
            <li>
              <b>01</b> Elige Oro 18K, Plata 925 o combinación
            </li>
            <li>
              <b>02</b> Selecciona cordón, dijes y tu talla
            </li>
            <li>
              <b>03</b> Envía tu pedido o cotización por WhatsApp
            </li>
          </ol>
          <button type="button" className="btn gold-btn" onClick={() => navigate("designer")}>
            Crear mi diseño <Icon name="arrow" />
          </button>
        </div>
        <div className="customizer-art">
          <span className="floating-label one">ORO 18K · PLATA 925</span>
          <span className="floating-label two">CORDÓN TEJIDO</span>
          <span className="floating-label three">DIJE CERTIFICADO</span>
          <BraceletVisual pieces={HERO_PREVIEW_PIECES} cord="#292a2b" />
        </div>
      </section>

      {COMBO_PRODUCTS.length > 0 && (
        <section className="section combos-section">
          <SectionTitle
            eyebrow="EDICIÓN REGALO · SETS CURADOS"
            title="Combos Reloj + Manilla certificada"
            text="Empaque especial de regalo combinando relojería CURREN con manillas en oro 18K o plata ley 925."
            action={
              <button
                type="button"
                className="text-link dark"
                onClick={() => navigate("accessories")}
              >
                Ver todos los accesorios <Icon name="arrow" size={16} />
              </button>
            }
          />
          <div className="combos-grid">
            {COMBO_PRODUCTS.map((combo) => (
              <article className="combo-card" key={combo.id}>
                <div className="combo-card-img" onClick={() => openProduct(combo)}>
                  <img src={combo.image} alt={combo.name} loading="lazy" />
                  <span className="cert-badge">
                    <Icon name="shield" size={12} /> Incluye tarjeta física
                  </span>
                </div>
                <div className="combo-card-body">
                  <span className="eyebrow">{combo.metal?.toUpperCase() ?? "SET REGALO"}</span>
                  <h3>{combo.name}</h3>
                  <p>{combo.description}</p>
                  <div className="button-row">
                    <button
                      type="button"
                      className="btn dark-btn"
                      onClick={() => onAddToOrder(combo)}
                    >
                      <Icon name="bag" size={16} /> Añadir combo
                    </button>
                    <button
                      type="button"
                      className="btn outline-dark"
                      onClick={() => openProduct(combo)}
                    >
                      Ver detalles
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <div className="home-cert-wrap">
        <GoldCertificateBanner variant="banner" context="general" />
      </div>

      <TrustPaymentsSection />
      <ReviewsSection />
      <SocialSection />
    </>
  );
}
