import { Icon } from "./Icon";
import { SectionTitle } from "./SectionTitle";

const CLIENT_REVIEWS = [
  {
    name: "Sebastián R.",
    city: "Medellín",
    item: "Manilla Eclipse 18K + CURREN 8363",
    quote:
      "Me asesoraron súper bien por WhatsApp, me enviaron foto antes de despachar y la manilla llegó con su tarjeta de certificación de oro 18K impecable.",
  },
  {
    name: "Valentina M.",
    city: "Bogotá",
    item: "Manilla personalizada en Plata 925",
    quote:
      "Armé la manilla en el diseñador desde el celular, mandé el código por WhatsApp y quedó idéntica. La tarjeta de autenticidad y el empaque le dan un toque increíble.",
  },
  {
    name: "Camilo D.",
    city: "Cali",
    item: "CURREN 8440 Octagonal",
    quote:
      "Excelente atención y cumplimiento. Pagué por transferencia al confirmar disponibilidad y al día siguiente ya tenía la guía de envío.",
  },
];

export function ReviewsSection() {
  return (
    <section className="section reviews-section">
      <SectionTitle
        eyebrow="ENTREGAS Y EXPERIENCIAS"
        title="Clientes que confían en AUREO"
        text="Atención directa, envíos cumplidos a toda Colombia y piezas verificadas antes de cada entrega."
      />
      <div className="reviews-grid">
        {CLIENT_REVIEWS.map((review) => (
          <article className="review-card" key={review.name}>
            <div className="review-stars" aria-label="5 de 5 estrellas">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Icon key={idx} name="star" size={14} />
              ))}
            </div>
            <p>“{review.quote}”</p>
            <div className="review-meta">
              <b>{review.name}</b>
              <span>
                {review.city} · {review.item}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
