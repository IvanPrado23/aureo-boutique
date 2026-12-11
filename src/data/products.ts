import type { Product } from "../types";
import { CURREN_WATCHES } from "./currenWatches";

export const PRODUCT_PHOTOS = [
  "https://images.unsplash.com/photo-1619346270223-c137f4052523?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1639160740194-a0291217d28f?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1742486409820-494df5cc2cf8?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1611455102357-1945429b0e75?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1653461163268-e5fb66bfff8a?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1615944183270-2f16f0f3f826?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1655693488395-e464bbc71004?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1657165746548-ed543544842a?auto=format&fit=crop&w=1200&q=85",
] as const;

function formatCOP(amount: number): string {
  return `$${amount.toLocaleString("es-CO")} COP`;
}

const braceletSpecs = [
  {
    name: "Eclipse 18K",
    subcategory: "Tejida con balines 18K",
    material: "Acrílico negro · Balines oro 18K",
    color: "Negro y oro 18K",
    priceAmount: 295000,
    tag: "Personalizable",
    featured: true,
    description:
      "Contraste clásico entre acrílico negro satinado y balines en oro real de 18 quilates, tejida a mano con nudo corredizo.",
  },
  {
    name: "Cruz Serena",
    subcategory: "Con dije central 18K",
    material: "Cordón tejido · Componentes oro 18K",
    color: "Negro carbón y oro",
    priceAmount: null,
    tag: "Oro 18K",
    description:
      "Manilla de significado sereno con cruz central y balines equilibrados en oro 18K sobre cordón de alta resistencia.",
  },
  {
    name: "Corazón Áureo",
    subcategory: "Con dije central 18K",
    material: "Cordón tejido · Balines y corazón 18K",
    color: "Vino y dorado",
    priceAmount: 389000,
    tag: "Oro 18K",
    description:
      "Composición delicada protagonizada por un dije de corazón acompañado de balines graduados en oro de 18K.",
  },
  {
    name: "Nudo Imperial",
    subcategory: "Tejido macramé",
    material: "Cordón tejido · Balines oro 18K",
    color: "Negro y oro 18K",
    priceAmount: null,
    tag: "Personalizable",
    featured: true,
    description:
      "Tejido artesanal firme con secuencia simétrica de balines en oro 18K y separadores dorados.",
  },
  {
    name: "Fe Verde",
    subcategory: "Protección y estilo",
    material: "Acrílico verde · Componentes oro 18K",
    color: "Verde bosque y oro",
    priceAmount: 345000,
    tag: "Oro 18K",
    description:
      "Tonalidad verde oliva combinada con balines dorados en oro 18K para un aire fresco y distinguido.",
  },
  {
    name: "Medianoche",
    subcategory: "Minimalista 18K",
    material: "Cordón negro · Balines oro 18K",
    color: "Negro absoluto y oro",
    priceAmount: null,
    tag: "Oro 18K",
    description:
      "Diseño discreto pensado para llevar solo o junto a tu reloj CURREN favorito sin recargar la muñeca.",
  },
  {
    name: "Vínculo Rojo",
    subcategory: "Protección",
    material: "Cordón rojo · Balines oro 18K",
    color: "Rojo carmesí y oro",
    priceAmount: 315000,
    tag: "Personalizable",
    description:
      "Hilo rojo de intención tradicional elevado con detalles en oro de 18 quilates terminados a mano.",
  },
  {
    name: "Alba",
    subcategory: "Luminosa",
    material: "Acrílico blanco · Componentes oro 18K",
    color: "Blanco marfil y oro",
    priceAmount: 358000,
    tag: "Oro 18K",
    description:
      "Combinación cálida de blanco marfil y oro 18K con medalla central de brillo delicado.",
  },
  {
    name: "Devoción",
    subcategory: "Con dije central 18K",
    material: "Cordón beige · Virgen y balines 18K",
    color: "Beige arena y oro",
    priceAmount: null,
    tag: "Oro 18K",
    description:
      "Manilla artesanal con dije central de Virgen y balines en oro 18K, ajustable a la medida de tu muñeca.",
  },
  {
    name: "Órbita",
    subcategory: "Doble balance",
    material: "Acrílico negro · Balines oro 18K",
    color: "Negro y oro",
    priceAmount: 425000,
    tag: "Personalizable",
    description:
      "Secuencia de mayor presencia con balines grandes de oro 18K y acabados limpios.",
  },
];

const accessorySpecs = [
  {
    name: "Cadena Eslabón Fino 18K",
    subcategory: "Cadenas",
    material: "Oro 18K · Eslabón fino",
    color: "Oro amarillo 18K",
    priceAmount: null,
    tag: "Oro 18K",
    featured: true,
    optionLabel: "Largo",
    options: ["45 cm", "50 cm", "55 cm", "60 cm"],
    image: PRODUCT_PHOTOS[6],
    description:
      "Cadena liviana de eslabón clásico con brillo cálido, perfecta para llevar sola o combinar con un dije en oro de 18K.",
  },
  {
    name: "Anillo Sello Aureo",
    subcategory: "Anillos",
    material: "Oro laminado 18K · Acabado pulido",
    color: "Dorado espejo",
    priceAmount: 185000,
    tag: "Nuevo",
    optionLabel: "Talla",
    options: ["Talla 6", "Talla 7", "Talla 8", "Talla 9", "Por confirmar"],
    image: PRODUCT_PHOTOS[7],
    description:
      "Anillo tipo sello de líneas sobrias y superficie pulida. Un acento contemporáneo que complementa relojes y manillas.",
  },
  {
    name: "Esclava Minimal Dorada",
    subcategory: "Brazaletes rígidos",
    material: "Acero inoxidable · Baño oro 18K",
    color: "Dorado satinado",
    priceAmount: 165000,
    tag: "Más pedido",
    optionLabel: "Talla",
    options: ["S (15-16 cm)", "M (17-18 cm)", "L (19-20 cm)"],
    image: PRODUCT_PHOTOS[6],
    description:
      "Brazalete abierto de silueta arquitectónica diseñado para apilar junto a manillas tejidas o relojes clásicos.",
  },
  {
    name: "Dije Medalla Solar 18K",
    subcategory: "Dijes",
    material: "Oro 18K · Grabado delicado",
    color: "Oro 18K",
    priceAmount: null,
    tag: "Oro 18K",
    optionLabel: "Uso",
    options: ["Para cadena", "Para manilla"],
    image: PRODUCT_PHOTOS[7],
    description:
      "Dije circular de relieve sutil elaborado en oro de 18 quilates. Cotizamos según peso disponible del día.",
  },
  {
    name: "Topos Esfera 18K",
    subcategory: "Aretes",
    material: "Oro 18K · Cierre de seguridad",
    color: "Oro amarillo",
    priceAmount: 240000,
    tag: "Oro 18K",
    optionLabel: "Tamaño",
    options: ["3 mm", "4 mm", "5 mm"],
    image: PRODUCT_PHOTOS[6],
    description:
      "Aretes minimalistas en esfera pulida, cómodos para uso diario y elaborados con acabado de alta durabilidad.",
  },
  {
    name: "Estuche Viajero de Relojes",
    subcategory: "Accesorios de cuidado",
    material: "Cuero sintético premium · Gamuza interior",
    color: "Negro carbón",
    priceAmount: 145000,
    tag: "Ideal regalo",
    optionLabel: "Capacidad",
    options: ["1 reloj", "2 relojes + manillas", "3 relojes"],
    image: PRODUCT_PHOTOS[4],
    description:
      "Estuche rígido con interior suave en gamuza para proteger tus relojes CURREN, manillas y joyas durante tus viajes.",
  },
  {
    name: "Set Reloj CURREN + Manilla 18K",
    subcategory: "Sets de regalo",
    material: "Acero · Cordón tejido · Balines oro 18K",
    color: "Negro y oro 18K",
    priceAmount: null,
    tag: "Edición regalo",
    featured: true,
    optionLabel: "Talla manilla",
    options: ["16 cm", "17 cm", "18 cm", "19 cm", "Ajustable"],
    image: "/images/relojes/curren-8363-bicolor-negro-oro.jpg",
    description:
      "Combinación curada por nuestra boutique con reloj CURREN, manilla en oro 18K y caja de presentación especial lista para regalar.",
  },
  {
    name: "Kit de Limpieza & Paño Joyero",
    subcategory: "Accesorios de cuidado",
    material: "Microfibra tratada · Estuche compacto",
    color: "Crema y negro",
    priceAmount: 48000,
    optionLabel: "Presentación",
    options: ["Estándar"],
    image: PRODUCT_PHOTOS[7],
    description:
      "Paño profesional para mantener el brillo natural del oro 18K, el acero y los cristales de tus relojes sin rayarlos.",
  },
];

const BRACELETS: Product[] = braceletSpecs.map((item, i): Product => ({
  id: 100 + i + 1,
  name: item.name,
  category: "Manilla",
  subcategory: item.subcategory,
  material: item.material,
  color: item.color,
  priceAmount: item.priceAmount,
  priceLabel: item.priceAmount ? formatCOP(item.priceAmount) : "Precio bajo cotización",
  image: PRODUCT_PHOTOS[6 + (i % 2)],
  gallery: [
    PRODUCT_PHOTOS[6 + (i % 2)],
    PRODUCT_PHOTOS[7 - (i % 2)],
    PRODUCT_PHOTOS[0],
  ],
  specs: [
    { label: "Certificación", value: "Oro 18K · Material 100% certificado" },
    { label: "Respaldo incluido", value: "Tarjeta física de autenticidad entregada con tu compra" },
    { label: "Materiales", value: item.material },
    { label: "Color", value: item.color },
    { label: "Elaboración", value: "Tejido artesanal hecho a mano en Colombia" },
    { label: "Talla", value: "Ajustable o fabricada a la medida de tu muñeca" },
  ],
  description: `${item.description} Incluye tarjeta física que avala la autenticidad del material 100% certificado.`,
  careNote:
    "Evita contacto directo con químicos abrasivos, cloro o perfumes. Guárdala por separado junto a su tarjeta de certificación para conservar el brillo del oro 18K.",
  optionLabel: "Talla de muñeca",
  options: ["15 cm", "16 cm", "17 cm", "18 cm", "19 cm", "Ajustable"],
  tag: item.tag,
  ref: `AU-M${String(i + 1).padStart(3, "0")}`,
  featured: item.featured,
}));

const ACCESSORIES: Product[] = accessorySpecs.map((item, i): Product => {
  const isCertifiedGold = item.material.includes("18K");
  return {
    id: 200 + i + 1,
    name: item.name,
    category: "Accesorio",
    subcategory: item.subcategory,
    material: item.material,
    color: item.color,
    priceAmount: item.priceAmount,
    priceLabel: item.priceAmount ? formatCOP(item.priceAmount) : "Consultar precio",
    image: item.image,
    gallery: [item.image, PRODUCT_PHOTOS[6], PRODUCT_PHOTOS[7]],
    specs: isCertifiedGold
      ? [
          { label: "Certificación", value: "Material en oro 100% certificado" },
          {
            label: "Respaldo incluido",
            value: "Tarjeta física de autenticidad entregada al momento de la compra",
          },
          { label: "Materiales", value: item.material },
          { label: "Color", value: item.color },
          { label: "Entrega", value: "Envíos a toda Colombia · Empaque de presentación AUREO" },
        ]
      : undefined,
    description: isCertifiedGold
      ? `${item.description} Material 100% certificado, entregado con su tarjeta física de autenticidad.`
      : item.description,
    careNote:
      "Guarda cada accesorio en su bolsa o estuche individual y límpialo suavemente después de cada uso.",
    optionLabel: item.optionLabel,
    options: item.options,
    tag: item.tag,
    ref: `AU-A${String(i + 1).padStart(3, "0")}`,
    featured: item.featured,
  };
});

export const PRODUCTS: Product[] = [...CURREN_WATCHES, ...BRACELETS, ...ACCESSORIES];

export const FEATURED_PRODUCTS: Product[] = [
  CURREN_WATCHES[0], // CURREN 8440 Octagonal
  BRACELETS[0], // Eclipse 18K
  CURREN_WATCHES[2], // CURREN 8355 Ejecutivo
  ACCESSORIES[0], // Cadena Eslabón Fino 18K
  CURREN_WATCHES[1], // CURREN 8442 Tonneau Silicona
  CURREN_WATCHES[4], // CURREN 8329 Legend Cuero
  BRACELETS[3], // Nudo Imperial
  ACCESSORIES[6], // Set Reloj CURREN + Manilla 18K
];
