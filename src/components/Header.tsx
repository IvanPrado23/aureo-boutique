import { useState } from "react";
import { STORE_CONFIG } from "../config/store";
import type { Page } from "../types";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

interface HeaderProps {
  currentPage: Page;
  navigate: (p: Page) => void;
  favoritesCount: number;
  bagCount: number;
  openSearch: () => void;
  openBag: () => void;
}

export function Header({
  currentPage,
  navigate,
  favoritesCount,
  bagCount,
  openSearch,
  openBag,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (page: Page) => {
    navigate(page);
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="announcement">
        <div className="announcement-inner">
          <span className="announcement-copy">{STORE_CONFIG.announcementText}</span>
          <SocialLinks variant="compact" />
        </div>
      </div>

      <div className="nav-shell">
        <button
          type="button"
          className="mobile-icon"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>

        <Logo onClick={() => go("home")} />

        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Navegación principal">
          <button
            type="button"
            className={currentPage === "watches" ? "nav-active" : ""}
            onClick={() => go("watches")}
          >
            Relojes
          </button>
          <button
            type="button"
            className={currentPage === "bracelets" ? "nav-active" : ""}
            onClick={() => go("bracelets")}
          >
            Manillas 18K
          </button>
          <button
            type="button"
            className={currentPage === "accessories" ? "nav-active" : ""}
            onClick={() => go("accessories")}
          >
            Accesorios
          </button>
          <button
            type="button"
            className={currentPage === "designs" ? "nav-active" : ""}
            onClick={() => go("designs")}
          >
            Colecciones
          </button>
          <button
            type="button"
            className={`designer-link ${currentPage === "designer" ? "nav-active" : ""}`}
            onClick={() => go("designer")}
          >
            Diseña tu manilla
          </button>

          <span className="mobile-divider" />
          <button type="button" className="mobile-only" onClick={() => go("catalog")}>
            Ver todo el catálogo
          </button>
          <button type="button" className="mobile-only" onClick={() => go("about")}>
            Nuestra historia
          </button>
          <button type="button" className="mobile-only" onClick={() => go("faq")}>
            Preguntas frecuentes
          </button>
          <button type="button" className="mobile-only" onClick={() => go("contact")}>
            Contacto y redes
          </button>
          <div className="mobile-only mobile-socials">
            <SocialLinks variant="pills" showLabels />
          </div>
        </nav>

        <div className="nav-actions">
          <button type="button" onClick={openSearch} aria-label="Buscar piezas">
            <Icon name="search" />
          </button>
          <button
            type="button"
            onClick={() => go("favorites")}
            aria-label="Favoritos"
            className="badge-icon"
          >
            <Icon name="heart" />
            {favoritesCount > 0 && <span>{favoritesCount}</span>}
          </button>
          <button
            type="button"
            onClick={openBag}
            aria-label="Bolsa de pedido por WhatsApp"
            className="badge-icon bag-trigger"
          >
            <Icon name="bag" />
            {bagCount > 0 && <span>{bagCount}</span>}
          </button>
          <a
            className="nav-wa"
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={18} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
