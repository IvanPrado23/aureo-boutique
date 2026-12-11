import { useState } from "react";
import type { FormEvent } from "react";
import { Icon } from "../components/Icon";
import { SocialSection } from "../components/SocialSection";
import { TrustPaymentsSection } from "../components/TrustPaymentsSection";
import { STORE_CONFIG } from "../config/store";
import type { Page } from "../types";
import {
  buildContactFormMessage,
  buildGeneralWhatsAppUrl,
  buildWhatsAppUrl,
} from "../utils/whatsapp";

interface ContactPageProps {
  navigate: (p: Page) => void;
}

const TOPICS = [
  "Realizar un pedido",
  "Cotizar manilla personalizada (Oro 18K o Plata 925)",
  "Consultar disponibilidad de relojes CURREN o accesorios",
  "Envíos y tiempos de entrega",
  "Otra consulta",
];

export function ContactPage({ navigate }: ContactPageProps) {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const url = buildWhatsAppUrl(buildContactFormMessage({ name, topic, message }));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="contact-wrapper">
      <section className="contact-page">
        <div>
          <span className="eyebrow">ATENCIÓN PERSONAL · PEDIDOS WHATSAPP</span>
          <h1>
            Hablemos de
            <br />
            tu próxima pieza.
          </h1>
          <p>
            Recibimos todos los pedidos directamente por WhatsApp para brindarte asesoría real en
            tallas, materiales, disponibilidad y entrega.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Tu nombre
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Andrés Morales"
              />
            </label>
            <label>
              ¿En qué te ayudamos?
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                {TOPICS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Cuéntanos qué pieza buscas
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Referencia, color de cordón, tipo de reloj, accesorio o ciudad de envío..."
              />
            </label>
            <div className="button-row">
              <button type="submit" className="btn gold-btn">
                <Icon name="whatsapp" size={18} /> Enviar mensaje por WhatsApp
              </button>
              <a
                className="btn outline-dark"
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir chat directo
              </a>
            </div>
          </form>
        </div>

        <aside>
          <span>LÍNEA DE PEDIDOS WHATSAPP</span>
          <b>{STORE_CONFIG.whatsappDisplay}</b>
          <p>{STORE_CONFIG.paymentNotice}</p>
          <hr />
          <span>HORARIO DE ATENCIÓN</span>
          <b>{STORE_CONFIG.scheduleDays}</b>
          <p>
            {STORE_CONFIG.scheduleHours}
            <br />
            {STORE_CONFIG.timezoneLabel}
          </p>
          <hr />
          <span>¿YA TIENES UNA IDEA DE MANILLA?</span>
          <p>
            Usa nuestro diseñador para enviarnos una composición completa en oro 18K lista para
            cotizar.
          </p>
          <button type="button" className="text-link dark" onClick={() => navigate("designer")}>
            Ir al diseñador <Icon name="arrow" size={16} />
          </button>
        </aside>
      </section>

      <TrustPaymentsSection compact />

      <SocialSection
        eyebrow="REDES OFICIALES"
        title="Encuéntranos también en redes"
        text="Síguenos en Instagram, Facebook y TikTok para ver novedades diarias, entregas reales y videos del taller."
        compact
      />
    </main>
  );
}
