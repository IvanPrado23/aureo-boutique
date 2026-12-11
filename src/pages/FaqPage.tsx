import { useState } from "react";
import { Icon } from "../components/Icon";
import { FAQ_ITEMS } from "../data/faq";
import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";

export function FaqPage() {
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
          Todo lo que necesitas saber sobre pedidos por WhatsApp, oro 18K, personalización y envíos.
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
          <p>¿Tienes otra duda sobre una pieza, talla o envío?</p>
          <a
            className="btn gold-btn"
            href={buildGeneralWhatsAppUrl("Hola AUREO 18K, tengo una pregunta antes de hacer mi pedido.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={18} /> Preguntar por WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}
