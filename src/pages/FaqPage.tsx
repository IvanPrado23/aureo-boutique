import { useState } from "react";
import { Icon } from "../components/Icon";
import { FAQ_ITEMS } from "../data/faq";
import type { SizeGuideTab } from "../types";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";

interface FaqPageProps {
  openSizeGuide: (tab: SizeGuideTab) => void;
}

export function FaqPage({ openSizeGuide }: FaqPageProps) {
  const categories = ["Todas", ...Array.from(new Set(FAQ_ITEMS.map((item) => item.category)))];
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  const visible =
    selectedCategory === "Todas"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <main className="simple-page faq-page">
      <div className="simple-hero">
        <span className="eyebrow">PREGUNTAS FRECUENTES</span>
        <h1>Estamos para orientarte</h1>
        <p>
          Todo lo que necesitas saber sobre pedidos por WhatsApp, oro 18K y plata 925 certificados,
          personalización, tallas y envíos.
        </p>

        <div className="faq-tabs">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              className={selectedCategory === cat ? "active" : ""}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="faq-list">
        {visible.map((item, idx) => (
          <details key={item.question} open={idx === 0}>
            <summary>
              <span>
                <small className="faq-cat">{item.category}</small>
                {item.question}
              </span>
              <Icon name="plus" size={18} />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}

        <div className="faq-cta">
          <p>¿Necesitas verificar tu talla o tienes otra pregunta antes de pedir?</p>
          <div className="button-row faq-cta-buttons">
            <button
              type="button"
              className="btn outline-dark"
              onClick={() => openSizeGuide("bracelets")}
            >
              <Icon name="ruler" size={16} /> Ver guía de tallas
            </button>
            <a
              className="btn gold-btn"
              href={buildGeneralWhatsAppUrl(
                "Hola AUREO Boutique, tengo una pregunta antes de hacer mi pedido.",
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={18} /> Preguntar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
