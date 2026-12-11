import { useEffect } from "react";
import { STORE_CONFIG } from "../config/store";
import { buildAdvisoryWhatsAppUrl } from "../utils/whatsapp";
import { Icon } from "./Icon";
import { SocialLinks } from "./SocialLinks";

interface AdvisoryModalProps {
  open: boolean;
  onClose: () => void;
}

export function AdvisoryModal({ open, onClose }: AdvisoryModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="advisory-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="advisory-title"
    >
      <div className="advisory-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="advisory-close"
          onClick={onClose}
          aria-label="Cerrar panel de asesoría"
          title="Cerrar y explorar la página"
        >
          <Icon name="close" size={20} />
        </button>

        <div className="advisory-header">
          <img
            src="/images/logo-aureo.png"
            alt={`${STORE_CONFIG.brandName} ${STORE_CONFIG.brandTagline}`}
            className="advisory-logo"
          />
          <span className="eyebrow light">ATENCIÓN PERSONALIZADA · 18K</span>
        </div>

        <div className="advisory-body">
          <h2 id="advisory-title">
            ¿Deseas recibir una
            <br />
            <em>asesoría personalizada?</em>
          </h2>
          <p>
            Te acompañamos en vivo por WhatsApp para elegir tu reloj CURREN, diseñar tu manilla en
            oro 18K o plata 925 certificados, y confirmar disponibilidad y envíos en Colombia.
          </p>

          <div className="advisory-actions">
            <a
              className="btn gold-btn full"
              href={buildAdvisoryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
            >
              <Icon name="whatsapp" size={19} /> Sí, quiero asesoría por WhatsApp
            </a>
            <button type="button" className="advisory-skip" onClick={onClose}>
              No gracias, quiero explorar la página
            </button>
          </div>

          <div className="advisory-footer">
            <span>
              {STORE_CONFIG.scheduleDays} · {STORE_CONFIG.scheduleHours}
            </span>
            <SocialLinks variant="dark" />
          </div>
        </div>
      </div>
    </div>
  );
}
