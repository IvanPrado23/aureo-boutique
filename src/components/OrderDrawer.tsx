import { useEffect, useMemo } from "react";
import { STORE_CONFIG } from "../config/store";
import { usePersistentState } from "../hooks/usePersistentState";
import type { CustomerOrderInfo, DeliveryMethod, OrderItem, Page } from "../types";
import { formatPriceCOP } from "../utils/search";
import { STORAGE_KEYS } from "../utils/storage";
import { buildOrderBagMessage, buildWhatsAppUrl } from "../utils/whatsapp";
import { Icon } from "./Icon";

interface OrderDrawerProps {
  open: boolean;
  onClose: () => void;
  items: OrderItem[];
  knownSubtotal: number;
  hasQuotedItems: boolean;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearBag: () => void;
  navigate: (page: Page) => void;
  notify: (message: string) => void;
}

const DEFAULT_CUSTOMER: CustomerOrderInfo = {
  customerName: "",
  city: "",
  deliveryMethod: "Envío nacional",
  notes: "",
};

export function OrderDrawer({
  open,
  onClose,
  items,
  knownSubtotal,
  hasQuotedItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  navigate,
  notify,
}: OrderDrawerProps) {
  const [customer, setCustomer] = usePersistentState<CustomerOrderInfo>(
    STORAGE_KEYS.customerDraft,
    DEFAULT_CUSTOMER,
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const orderMessage = useMemo(
    () => buildOrderBagMessage(items, customer, knownSubtotal, hasQuotedItems),
    [items, customer, knownSubtotal, hasQuotedItems],
  );

  const whatsappHref = useMemo(() => buildWhatsAppUrl(orderMessage), [orderMessage]);

  if (!open) return null;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      notify("Resumen del pedido copiado");
    } catch {
      notify("No se pudo copiar automáticamente. Usa el botón de WhatsApp.");
    }
  };

  return (
    <div
      className="drawer-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Bolsa de pedido por WhatsApp"
    >
      <aside className="order-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="order-drawer-head">
          <div>
            <span className="eyebrow">PEDIDO DIRECTO · SIN PASARELA</span>
            <h2>Tu bolsa de pedido</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Cerrar bolsa">
            <Icon name="close" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="order-drawer-empty">
            <Icon name="bag" size={40} />
            <h3>Tu bolsa de pedido está vacía</h3>
            <p>
              Añade relojes, manillas 18K, accesorios o tu diseño personalizado para enviar todo tu
              pedido en un solo mensaje de WhatsApp.
            </p>
            <div className="order-drawer-empty-actions">
              <button
                type="button"
                className="btn dark-btn full"
                onClick={() => {
                  onClose();
                  navigate("catalog");
                }}
              >
                Explorar catálogo
              </button>
              <button
                type="button"
                className="btn gold-btn full"
                onClick={() => {
                  onClose();
                  navigate("designer");
                }}
              >
                Diseñar mi manilla 18K
              </button>
            </div>
          </div>
        ) : (
          <div className="order-drawer-body">
            <div className="order-items-list">
              {items.map((item) => {
                if (item.kind === "product") {
                  return (
                    <div className="order-item" key={item.itemId}>
                      <img src={item.image} alt={item.name} />
                      <div className="order-item-info">
                        <span className="order-item-cat">
                          {item.category} · {item.ref}
                        </span>
                        <h4>{item.name}</h4>
                        {item.option && <small>{item.option}</small>}
                        <b>
                          {item.priceAmount !== null
                            ? formatPriceCOP(item.priceAmount * item.quantity)
                            : item.priceLabel}
                        </b>
                        <div className="order-item-controls">
                          <div className="qty-stepper">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.itemId, -1)}
                              aria-label="Disminuir cantidad"
                            >
                              <Icon name="minus" size={13} />
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.itemId, 1)}
                              aria-label="Aumentar cantidad"
                            >
                              <Icon name="plus" size={13} />
                            </button>
                          </div>
                          <button
                            type="button"
                            className="order-remove"
                            onClick={() => onRemoveItem(item.itemId)}
                            aria-label="Eliminar pieza"
                          >
                            <Icon name="trash" size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div className="order-item order-item--custom" key={item.itemId}>
                    <div
                      className="order-custom-swatch"
                      style={{ borderColor: item.design.cordHex }}
                    >
                      <span style={{ background: item.design.cordHex }} />
                      <small>18K</small>
                    </div>
                    <div className="order-item-info">
                      <span className="order-item-cat">
                        Manilla personalizada · {item.design.code}
                      </span>
                      <h4>{item.design.name}</h4>
                      <small>
                        {item.design.metalSummary} · Cordón {item.design.cordName} ·{" "}
                        {item.design.wristSize} · {item.design.pieces.length} piezas
                      </small>
                      <b>Precio bajo cotización</b>
                      <div className="order-item-controls">
                        <div className="qty-stepper">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.itemId, -1)}
                            aria-label="Disminuir cantidad"
                          >
                            <Icon name="minus" size={13} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.itemId, 1)}
                            aria-label="Aumentar cantidad"
                          >
                            <Icon name="plus" size={13} />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="order-remove"
                          onClick={() => onRemoveItem(item.itemId)}
                          aria-label="Eliminar diseño"
                        >
                          <Icon name="trash" size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="order-summary-box">
              <div className="order-summary-row">
                <span>Subtotal referencial</span>
                <strong>
                  {knownSubtotal > 0 ? formatPriceCOP(knownSubtotal) : "Bajo cotización"}
                </strong>
              </div>
              {hasQuotedItems && (
                <p className="order-summary-hint">
                  Incluye piezas personalizadas o bajo cotización. Confirmamos el valor exacto por
                  WhatsApp.
                </p>
              )}
            </div>

            <div className="order-customer-form">
              <h3>Datos para tu pedido</h3>
              <label>
                Tu nombre
                <input
                  value={customer.customerName}
                  onChange={(e) => setCustomer({ ...customer, customerName: e.target.value })}
                  placeholder="Ej. Laura Gómez"
                />
              </label>
              <label>
                Ciudad / dirección aproximada
                <input
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  placeholder="Ej. Medellín, El Poblado"
                />
              </label>
              <label>
                Modalidad de entrega
                <select
                  value={customer.deliveryMethod}
                  onChange={(e) =>
                    setCustomer({
                      ...customer,
                      deliveryMethod: e.target.value as DeliveryMethod,
                    })
                  }
                >
                  {STORE_CONFIG.deliveryMethods.map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Observaciones (opcional)
                <textarea
                  value={customer.notes}
                  onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                  placeholder="Empaque de regalo, fecha especial o dudas..."
                />
              </label>
            </div>

            <div className="quote-note">
              {STORE_CONFIG.paymentNotice}
              <div className="drawer-payment-chips">
                {STORE_CONFIG.paymentMethods.map((m) => (
                  <span key={m.name}>{m.name}</span>
                ))}
              </div>
            </div>

            <div className="order-drawer-actions">
              <a
                className="btn gold-btn full"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" /> Enviar pedido por WhatsApp
              </a>
              <div className="order-secondary-row">
                <button type="button" className="btn-inline" onClick={copySummary}>
                  <Icon name="copy" size={14} /> Copiar resumen
                </button>
                <button
                  type="button"
                  className="btn-inline muted"
                  onClick={() => {
                    onClearBag();
                    notify("Bolsa de pedido vaciada");
                  }}
                >
                  <Icon name="trash" size={14} /> Vaciar bolsa
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
