import { BraceletVisual } from "../components/BraceletVisual";
import { GoldCertificateBanner } from "../components/GoldCertificateBanner";
import { Icon } from "../components/Icon";
import { ProductCard } from "../components/ProductCard";
import { SectionTitle } from "../components/SectionTitle";
import { SocialSection } from "../components/SocialSection";
import { HERO_PREVIEW_PIECES } from "../data/designer";
import { FEATURED_PRODUCTS, PRODUCT_PHOTOS } from "../data/products";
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
        <img src={PRODUCT_PHOTOS[0]} alt="Reloj y joyería de estilo premium AUREO 18K" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="eyebrow light">MANILLAS 18K · ACCESORIOS · RELOJERÍA</span>
          <h1>
            El lujo está en
            <br />
            <em>cada detalle.</em>
          </h1>
          <p>
            Manillas artesanales en oro de 18K, accesorios seleccionados y relojería CURREN
            original. Arma tu pedido en minutos y confírmalo directamente con un asesor por
            WhatsApp.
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
          <b>Edición Obsidiana · 18K</b>
        </div>
      </section>

      <section className="intro-band">
        <span>PIEZAS CON INTENCIÓN</span>
        <p>
          Una boutique donde el brillo del oro de 18K, la relojería y los accesorios se unen bajo
          asesoría personalizada.
        </p>
        <i>18K</i>
      </section>

      <section className="section categories">
        <SectionTitle
          eyebrow="DESCUBRE AUREO"
          title="Nuestras líneas principales"
          text="Relojes, manillas artesanales en oro 18K, accesorios seleccionados y diseños hechos a tu medida."
        />
        <div className="category-grid category-grid--four">
          <button type="button" className="category-card" onClick={() => navigate("bracelets")}>
            <img src={PRODUCT_PHOTOS[6]} alt="Manillas de oro 18K certificado" />
            <span>01</span>
            <div>
              <small>ORO 18K · 100% CERTIFICADO</small>
              <h3>Manillas 18K</h3>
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
            <img src={PRODUCT_PHOTOS[7]} alt="Accesorios en oro certificado" />
            <span>03</span>
            <div>
              <small>ORO CERTIFICADO · CON TARJETA</small>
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
              <small>CREADA POR TI</small>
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
          <span className="eyebrow light">EL ESTUDIO AUREO</span>
          <h2>
            Tu estilo.
            <br />
            Tu combinación.
            <br />
            <em>Tu manilla.</em>
          </h2>
          <p>
            Elige el color del cordón, combina balines en oro de 18K, acrílicos y dijes centrales.
            Envía tu diseño por WhatsApp y nosotros lo tejemos a mano.
          </p>
          <ol>
            <li>
              <b>01</b> Elige el cordón y tu talla
            </li>
            <li>
              <b>02</b> Añade balines 18K y dijes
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
          <span className="floating-label one">ORO 18K</span>
          <span className="floating-label two">CORDÓN NEGRO</span>
          <span className="floating-label three">DIJE CENTRAL</span>
          <BraceletVisual pieces={HERO_PREVIEW_PIECES} cord="#292a2b" />
        </div>
      </section>

      <section className="trust">
        <div>
          <b>01</b>
          <span>
            <strong>Elige tus piezas</strong>Relojes, manillas 18K, accesorios o tu diseño
          </span>
        </div>
        <div>
          <b>02</b>
          <span>
            <strong>Arma tu bolsa</strong>Sin registros ni pasarelas complicadas
          </span>
        </div>
        <div>
          <Icon name="whatsapp" size={34} />
          <span>
            <strong>Pedido por WhatsApp</strong>Confirmamos stock, total y envío contigo
          </span>
        </div>
        <div>
          <Icon name="shield" size={34} />
          <span>
            <strong>Oro 100% certificado</strong>Entregamos tarjeta física de autenticidad en cada
            compra
          </span>
        </div>
      </section>

      <div className="home-cert-wrap">
        <GoldCertificateBanner variant="banner" context="general" />
      </div>

      <SocialSection />
    </>
  );
}
