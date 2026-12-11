import type { Page } from "../types";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";
import { Icon } from "./Icon";

interface MobileBottomNavProps {
  currentPage: Page;
  bagCount: number;
  navigate: (page: Page) => void;
  openBag: () => void;
}

export function MobileBottomNav({
  currentPage,
  bagCount,
  navigate,
  openBag,
}: MobileBottomNavProps) {
  const isCatalogSection =
    currentPage === "catalog" ||
    currentPage === "watches" ||
    currentPage === "bracelets" ||
    currentPage === "accessories" ||
    currentPage === "product";

  return (
    <nav className="mobile-bottom-nav" aria-label="Navegación rápida móvil">
      <button
        type="button"
        className={currentPage === "home" ? "active" : ""}
        onClick={() => navigate("home")}
      >
        <Icon name="home" size={20} />
        <span>Inicio</span>
      </button>

      <button
        type="button"
        className={isCatalogSection ? "active" : ""}
        onClick={() => navigate("catalog")}
      >
        <Icon name="grid" size={20} />
        <span>Catálogo</span>
      </button>

      <button
        type="button"
        className={`bottom-nav-accent ${currentPage === "designer" ? "active" : ""}`}
        onClick={() => navigate("designer")}
      >
        <Icon name="sparkles" size={20} />
        <span>Diseñar</span>
      </button>

      <button type="button" className="bottom-nav-bag" onClick={openBag}>
        <Icon name="bag" size={20} />
        {bagCount > 0 && <em>{bagCount}</em>}
        <span>Bolsa</span>
      </button>

      <a
        href={buildGeneralWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="bottom-nav-wa"
      >
        <Icon name="whatsapp" size={20} />
        <span>WhatsApp</span>
      </a>
    </nav>
  );
}
