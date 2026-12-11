import { SOCIAL_PROFILES, STORE_CONFIG } from "../config/store";
import type { Page } from "../types";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

interface FooterProps {
  navigate: (p: Page) => void;
  openSizeGuide: () => void;
}

export function Footer({ navigate, openSizeGuide }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div>
          <Logo dark onClick={() => navigate("home")} />
          <p>
            Manillas artesanales en oro 18K y plata ley 925 100% certificados con tarjeta de
            autenticidad, relojería CURREN original y accesorios. Pedidos directos por WhatsApp.
          </p>
          <button type="button" className="text-link" onClick={() => navigate("contact")}>
            Hablar con un asesor <Icon name="arrow" size={16} />
          </button>
        </div>

        <div>
          <b>Explora</b>
          <button type="button" onClick={() => navigate("watches")}>
            Relojes
          </button>
          <button type="button" onClick={() => navigate("bracelets")}>
            Manillas Oro y Plata
          </button>
          <button type="button" onClick={() => navigate("accessories")}>
            Accesorios
          </button>
          <button type="button" onClick={() => navigate("designer")}>
            Diseña tu manilla
          </button>
          <button type="button" onClick={() => navigate("designs")}>
            Colecciones
          </button>
        </div>

        <div>
          <b>La boutique</b>
          <button type="button" onClick={() => navigate("about")}>
            Nuestra historia
          </button>
          <button type="button" onClick={() => navigate("faq")}>
            Preguntas frecuentes
          </button>
          <button type="button" onClick={() => navigate("contact")}>
            Contacto y WhatsApp
          </button>
          <button type="button" onClick={openSizeGuide}>
            Guía de tallas y medidas
          </button>
          <button type="button" onClick={() => navigate("favorites")}>
            Mis favoritos
          </button>
        </div>

        <div>
          <b>Pedidos y redes sociales</b>
          <p>
            {STORE_CONFIG.scheduleDays}
            <br />
            {STORE_CONFIG.scheduleHours} · {STORE_CONFIG.timezoneLabel}
          </p>
          <a
            className="outline-light"
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={18} /> Pedir por WhatsApp
          </a>
          <div className="footer-socials">
            {SOCIAL_PROFILES.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-pill"
              >
                <Icon name={social.id} size={15} />
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 {STORE_CONFIG.brandName} 18K</span>
        <span>Pedidos exclusivos vía WhatsApp · Sin pasarela de pagos en línea</span>
        <span>
          {STORE_CONFIG.country} · {STORE_CONFIG.currency}
        </span>
      </div>
    </footer>
  );
}
