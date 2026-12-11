import { STORE_CONFIG } from "../config/store";
import type {
  CustomBraceletOrderData,
  CustomerOrderInfo,
  OrderItem,
  Product,
} from "../types";
import { formatPriceCOP } from "./search";

export function buildWhatsAppUrl(message: string): string {
  const phone = STORE_CONFIG.whatsappNumber.replace(/\D/g, "");
  const base = phone ? `https://wa.me/${phone}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(customGreeting?: string): string {
  const text =
    customGreeting ||
    `Hola, quisiera recibir asesoría de ${STORE_CONFIG.brandName} 18K sobre manillas de oro, relojes o accesorios.`;
  return buildWhatsAppUrl(text);
}

export function buildAdvisoryWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `Hola ${STORE_CONFIG.brandName} 18K, acabo de ingresar a la página web y me gustaría recibir una asesoría personalizada sobre sus relojes CURREN, manillas en oro 18K y accesorios.`,
  );
}

export function buildSingleProductMessage(
  product: Product,
  options?: { selectedOption?: string; quantity?: number },
): string {
  const qty = options?.quantity ?? 1;
  const article =
    product.category === "Reloj"
      ? "el reloj"
      : product.category === "Manilla"
        ? "la manilla"
        : "el accesorio";

  const lines = [
    `Hola ${STORE_CONFIG.brandName} 18K, quiero realizar un pedido / consulta por WhatsApp:`,
    "",
    `*Pieza:* ${product.name} (${article})`,
    `*Referencia:* ${product.ref}`,
    `*Categoría:* ${product.category} · ${product.subcategory}`,
    `*Material:* ${product.material}`,
    `*Cantidad:* ${qty}`,
  ];

  if (options?.selectedOption && product.optionLabel) {
    lines.push(`*${product.optionLabel}:* ${options.selectedOption}`);
  }

  lines.push(`*Valor de referencia:* ${product.priceLabel}`);
  lines.push("");
  lines.push("¿Me podrían confirmar disponibilidad, valor final y opciones de entrega?");

  return lines.join("\n");
}

export function buildCustomBraceletMessage(design: CustomBraceletOrderData): string {
  const lines = [
    `Hola ${STORE_CONFIG.brandName} 18K, quiero cotizar y pedir una *manilla personalizada*:`,
    "",
    `*Código del diseño:* ${design.code}`,
    `*Nombre del diseño:* ${design.name}`,
    `*Metal certificado:* ${design.metalSummary}`,
    `*Color del cordón:* ${design.cordName}`,
    `*Talla de muñeca:* ${design.wristSize}`,
    `*Total de componentes:* ${design.pieces.length}`,
    "",
    "*Desglose de piezas:*",
    ...design.componentSummary.map((line) => `• ${line}`),
    "",
    `*Orden de piezas:* ${design.sequence || "Sin piezas"}`,
    `*Observaciones:* ${design.notes.trim() || "Sin observaciones"}`,
    "",
    "¿Me confirman el precio y tiempo de elaboración para coordinar el pedido?",
  ];

  return lines.join("\n");
}

export function buildOrderBagMessage(
  items: OrderItem[],
  customer: CustomerOrderInfo,
  knownSubtotal: number,
  hasQuotedItems: boolean,
): string {
  const lines: string[] = [
    `Hola *${STORE_CONFIG.brandName} 18K*, quiero confirmar el siguiente *pedido por WhatsApp*:`,
    "",
  ];

  items.forEach((item, index) => {
    if (item.kind === "product") {
      const unitInfo = item.priceAmount
        ? `${formatPriceCOP(item.priceAmount * item.quantity)} (${item.priceLabel} c/u)`
        : item.priceLabel;
      lines.push(`${index + 1}. *${item.name}* (Ref. ${item.ref})`);
      lines.push(`   • Categoría: ${item.category} | Cant.: ${item.quantity}`);
      if (item.option) {
        lines.push(`   • Opción / Talla: ${item.option}`);
      }
      lines.push(`   • Valor: ${unitInfo}`);
    } else {
      const { design } = item;
      lines.push(`${index + 1}. *Manilla Personalizada: ${design.name}* (${design.code})`);
      lines.push(
        `   • Cant.: ${item.quantity} | Metal: ${design.metalSummary} | Cordón: ${design.cordName} | Talla: ${design.wristSize}`,
      );
      lines.push(`   • Componentes: ${design.componentSummary.join(", ")}`);
      lines.push(`   • Secuencia: ${design.sequence}`);
      if (design.notes.trim()) {
        lines.push(`   • Nota: ${design.notes.trim()}`);
      }
      lines.push("   • Valor: Bajo cotización");
    }
    lines.push("");
  });

  if (knownSubtotal > 0) {
    lines.push(
      `*Subtotal referencial (piezas con precio):* ${formatPriceCOP(knownSubtotal)}${
        hasQuotedItems ? " + piezas bajo cotización" : ""
      }`,
    );
  } else {
    lines.push("*Total:* Piezas sujetas a cotización por asesor");
  }

  lines.push("");
  lines.push("*Datos del cliente:*");
  if (customer.customerName.trim()) {
    lines.push(`• Nombre: ${customer.customerName.trim()}`);
  }
  if (customer.city.trim()) {
    lines.push(`• Ciudad / Dirección: ${customer.city.trim()}`);
  }
  lines.push(`• Entrega preferida: ${customer.deliveryMethod}`);
  if (customer.notes.trim()) {
    lines.push(`• Comentarios: ${customer.notes.trim()}`);
  }

  lines.push("");
  lines.push("Quedo atento(a) para confirmar disponibilidad, total final y coordinar el pago y envío.");

  return lines.join("\n");
}

export function buildFavoritesMessage(items: Product[]): string {
  const lines = [
    `Hola ${STORE_CONFIG.brandName} 18K, me interesan estas piezas que guardé en mis favoritos:`,
    "",
    ...items.map(
      (p, i) => `${i + 1}. *${p.name}* (${p.category} · Ref. ${p.ref}) — ${p.priceLabel}`,
    ),
    "",
    "¿Me podrían indicar disponibilidad y asesoría para hacer mi pedido?",
  ];
  return lines.join("\n");
}

export function buildContactFormMessage(data: {
  name: string;
  topic: string;
  message: string;
}): string {
  const lines = [
    `Hola ${STORE_CONFIG.brandName} 18K, te escribo desde la página web:`,
    "",
    `*Nombre:* ${data.name.trim() || "Cliente"}`,
    `*Motivo:* ${data.topic}`,
    `*Mensaje:* ${data.message.trim() || "Quisiera recibir asesoría sobre sus productos."}`,
  ];
  return lines.join("\n");
}
