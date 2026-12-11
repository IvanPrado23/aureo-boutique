import { buildGeneralWhatsAppUrl } from "../utils/whatsapp";
import { Icon } from "./Icon";

interface WhatsAppFloatProps {
  bagCount: number;
  onOpenBag: () => void;
}

export function WhatsAppFloat({ bagCount, onOpenBag }: WhatsAppFloatProps) {
  if (bagCount > 0) {
    return (
      <button
        type="button"
        className="wa-float wa-float--bag"
        onClick={onOpenBag}
        aria-label={`Ver pedido de ${bagCount} piezas para WhatsApp`}
      >
        <Icon name="whatsapp" size={22} />
        <span>Finalizar pedido ({bagCount})</span>
      </button>
    );
  }

  return (
    <a
      className="wa-float"
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir a AUREO por WhatsApp"
    >
      <Icon name="whatsapp" size={22} />
      <span>Pedir por WhatsApp</span>
    </a>
  );
}
