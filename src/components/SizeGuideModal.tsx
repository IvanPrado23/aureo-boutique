import { useEffect, useState } from "react";
import type { SizeGuideTab } from "../types";
import { Icon } from "./Icon";

interface SizeGuideModalProps {
  open: boolean;
  initialTab?: SizeGuideTab;
  onClose: () => void;
}

export function SizeGuideModal({
  open,
  initialTab = "bracelets",
  onClose,
}: SizeGuideModalProps) {
  const [tab, setTab] = useState<SizeGuideTab>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, open]);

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
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Guía de tallas y medidas AUREO"
    >
      <div className="summary-modal size-guide-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar guía de tallas"
        >
          <Icon name="close" />
        </button>

        <span className="eyebrow">GUÍA DE MEDIDAS · AUREO</span>
        <h2>Encuentra tu talla ideal</h2>
        <p>Mide en menos de un minuto desde casa antes de enviar tu pedido por WhatsApp.</p>

        <div className="size-guide-tabs">
          <button
            type="button"
            className={tab === "bracelets" ? "active" : ""}
            onClick={() => setTab("bracelets")}
          >
            Manillas
          </button>
          <button
            type="button"
            className={tab === "chains" ? "active" : ""}
            onClick={() => setTab("chains")}
          >
            Cadenas
          </button>
          <button
            type="button"
            className={tab === "watches" ? "active" : ""}
            onClick={() => setTab("watches")}
          >
            Relojes
          </button>
        </div>

        {tab === "bracelets" && (
          <div className="size-guide-content">
            <ol className="size-steps">
              <li>
                <b>01</b> Rodea el hueso de tu muñeca con un hilo o cinta métrica sin apretar.
              </li>
              <li>
                <b>02</b> Marca el punto donde se unen y mide la longitud en una regla en cm.
              </li>
              <li>
                <b>03</b> Suma <b>1 cm</b> si prefieres un ajuste holgado, o elige <b>Ajustable</b>{" "}
                si es para regalo.
              </li>
            </ol>
            <div className="size-table">
              <div>
                <span>15 – 16 cm</span>
                <b>Muñeca delgada / pequeña</b>
              </div>
              <div>
                <span>17 – 18 cm</span>
                <b>Talla estándar (más común)</b>
              </div>
              <div>
                <span>19 – 20 cm</span>
                <b>Muñeca amplia / grande</b>
              </div>
              <div>
                <span>Ajustable</span>
                <b>Nudo corredizo adaptable (ideal regalo)</b>
              </div>
            </div>
          </div>
        )}

        {tab === "chains" && (
          <div className="size-guide-content">
            <p className="size-lead">
              Referencia de caída aproximada para cadenas en oro 18K y plata ley 925:
            </p>
            <div className="size-table">
              <div>
                <span>45 cm</span>
                <b>Al cuello / clavícula (corta, ideal mujer o uso pegado)</b>
              </div>
              <div>
                <span>50 cm</span>
                <b>Justo bajo la clavícula (estándar unisex más pedida)</b>
              </div>
              <div>
                <span>55 cm</span>
                <b>Sobre el pecho superior (cómoda con dije)</b>
              </div>
              <div>
                <span>60 cm</span>
                <b>Caída media en pecho (estilo destacado)</b>
              </div>
            </div>
          </div>
        )}

        {tab === "watches" && (
          <div className="size-guide-content">
            <p className="size-lead">
              Proporción del diámetro de caja de nuestros relojes CURREN en muñeca:
            </p>
            <div className="size-table">
              <div>
                <span>44 mm</span>
                <b>Estilizado y ejecutivo (ej. CURREN 8440 Octagonal)</b>
              </div>
              <div>
                <span>46 – 47 mm</span>
                <b>Presencia equilibrada (ej. CURREN 8355, 8363, 8442)</b>
              </div>
              <div>
                <span>48 mm</span>
                <b>Protagonista / deportivo (ej. CURREN 8329, 8314, 8459)</b>
              </div>
              <div>
                <span>Ajuste de pulso</span>
                <b>Los pulsos de acero se ajustan retirando eslabones</b>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
