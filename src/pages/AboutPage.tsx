import { GoldCertificateBanner } from "../components/GoldCertificateBanner";
import { Icon } from "../components/Icon";
import { SocialSection } from "../components/SocialSection";
import { PRODUCT_PHOTOS } from "../data/products";
import type { Page } from "../types";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";

interface AboutPageProps {
  navigate: (p: Page) => void;
}

export function AboutPage({ navigate }: AboutPageProps) {
  return (
    <main className="editorial">
      <div className="editorial-hero">
        <img src={PRODUCT_PHOTOS[7]} alt="Detalle artesanal de joyería AUREO 18K" />
        <div>
          <span className="eyebrow light">NUESTRA HISTORIA</span>
          <h1>
            El detalle como
            <br />
            <em>forma de expresión.</em>
          </h1>
        </div>
      </div>

      <section>
        <div>
          <span className="eyebrow">AUREO 18K</span>
          <h2>Una boutique nacida para crear conexiones reales.</h2>
        </div>
        <div>
          <p className="lead">
            Creemos que una pieza especial no solo complementa tu estilo: conserva momentos,
            intenciones y recuerdos que te acompañan todos los días.
          </p>
          <p>
            Reunimos manillas artesanales con balines y dijes en oro 18K 100% certificado,
            accesorios en oro y relojería CURREN original. Con cada manilla o accesorio en oro
            entregamos nuestra <b>tarjeta física de certificación</b> que avala la autenticidad del
            material. Además, confirmamos cada pedido directamente contigo por WhatsApp.
          </p>
          <div className="button-row">
            <button type="button" className="btn dark-btn" onClick={() => navigate("designer")}>
              Diseñar una manilla
            </button>
            <a
              className="btn gold-btn"
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={18} /> Hablar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <div className="home-cert-wrap">
        <GoldCertificateBanner variant="banner" context="general" />
      </div>

      <SocialSection compact />
    </main>
  );
}
