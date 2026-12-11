import { STORE_CONFIG } from "../config/store";
import { Icon } from "./Icon";

interface TrustPaymentsSectionProps {
  compact?: boolean;
}

export function TrustPaymentsSection({ compact = false }: TrustPaymentsSectionProps) {
  return (
    <section className={`section trust-payments ${compact ? "trust-payments--compact" : ""}`}>
      <div className="trust-payments-grid">
        <div className="tp-card">
          <span className="eyebrow">PAGOS AL CONFIRMAR POR WHATSAPP</span>
          <h3>Medios de pago seguros</h3>
          <p>
            No usamos pasarelas en línea: primero confirmamos disponibilidad y fotos reales contigo
            por WhatsApp y luego pagas por tu medio preferido.
          </p>
          <div className="payment-pills">
            {STORE_CONFIG.paymentMethods.map((method) => (
              <div className="payment-pill" key={method.name}>
                <b>{method.name}</b>
                <small>{method.detail}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="tp-card">
          <span className="eyebrow">ENVÍOS Y GARANTÍA</span>
          <h3>Respaldo en toda Colombia</h3>
          <ul className="tp-list">
            <li>
              <Icon name="truck" size={18} />
              <span>
                <b>Envíos nacionales asegurados</b>
                Despachos en 1–2 días hábiles para stock y 1–3 días hábiles para manillas a medida.
              </span>
            </li>
            <li>
              <Icon name="shield" size={18} />
              <span>
                <b>Certificación física 100% garantizada</b>
                Toda manilla o accesorio en Oro 18K o Plata 925 se entrega con su tarjeta física de
                autenticidad.
              </span>
            </li>
            <li>
              <Icon name="check" size={18} />
              <span>
                <b>Garantía en relojería CURREN</b>
                Verificación previa de maquinaria, cronógrafos y entrega en estuche de presentación.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
