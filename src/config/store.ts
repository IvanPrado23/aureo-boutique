import type { DeliveryMethod, SocialProfile } from "../types";

/**
 * Configuración central de la tienda AUREO 18K.
 * Actualiza el número de WhatsApp y los enlaces reales de tus redes sociales aquí
 * y se reflejarán automáticamente en toda la página.
 */
export const STORE_CONFIG = {
  brandName: "AUREO",
  brandTagline: "18K · BOUTIQUE",
  country: "Colombia",
  currency: "COP",
  /**
   * Número de WhatsApp en formato internacional SIN '+' ni espacios.
   * Ejemplo Colombia: "573001234567"
   * Si se deja vacío "", WhatsApp permitirá elegir el contacto manualmente.
   */
  whatsappNumber: "573000000000",
  whatsappDisplay: "+57 300 000 0000",
  scheduleDays: "Lunes a sábado",
  scheduleHours: "9:00 a.m. — 6:00 p.m.",
  timezoneLabel: "Hora Colombia",
  announcementText:
    "Pedidos directos por WhatsApp · Envíos a toda Colombia · Diseños en oro 18K hechos a tu medida",
  paymentNotice:
    "Por el momento no manejamos pasarela de pagos en línea. Al enviar tu pedido por WhatsApp, un asesor confirma disponibilidad, valor final y coordina contigo el pago y envío.",
  deliveryMethods: [
    "Envío nacional",
    "Domicilio en ciudad",
    "Coordinar entrega con asesor",
  ] as DeliveryMethod[],
} as const;

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@aureo.boutique",
    url: "https://www.instagram.com/aureo.boutique?bqrl=aTVhMHAzaGdvdzl1&utm_source=qr",
    tagline: "NOVEDADES Y LOOKBOOK",
    description:
      "Descubre nuevos lanzamientos de relojes, combinaciones de manillas 18K, accesorios y fotos reales de pedidos entregados.",
    cta: "Seguir en Instagram",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "AUREO Boutique",
    url: "https://www.facebook.com/share/1EFdwKRDZf/?mibextid=wwXIfr",
    tagline: "CATÁLOGO Y COMUNIDAD",
    description:
      "Consulta álbumes de colecciones, promociones de temporada, testimonios de clientes y novedades de nuestra tienda.",
    cta: "Visitar Facebook",
  },
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@aureo.boutique",
    url: "https://www.tiktok.com/@aureo.boutique",
    tagline: "TALLER EN VIVO Y DETALLES",
    description:
      "Mira cómo tejemos cada manilla a mano, el brillo real de nuestros balines 18K, relojes en muñeca y empaques de regalo.",
    cta: "Ver en TikTok",
  },
];
