import type { PreciousMetal, Product } from "../types";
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

interface BraceletSeed {
  name: string;
  metal: PreciousMetal;
  subcategory: string;
  material: string;
  color: string;
  priceAmount: number | null;
  tag: string;
  featured?: boolean;
  description: string;
}

const braceletSpecs: BraceletSeed[] = [
  {
    name: "Eclipse 18K",
    metal: "Oro 18K",
    subcategory: "Tejida con balines oro 18K",
    material: "Acrílico negro · Balines oro 18K",
    color: "Negro y oro 18K",
    priceAmount: 295000,
    tag: "Personalizable",
    featured: true,
    description:
      "Contraste clásico entre acrílico negro satinado y balines en oro real de 18 quilates, tejida a mano con nudo corredizo.",
  },
  {
    name: "Luna Plata 925",
    metal: "Plata 925",
    subcategory: "Tejida con balines plata 925",
    material: "Cordón negro · Balines y medalla plata 925",
    color: "Negro carbón y plata 925",
    priceAmount: 135000,
    tag: "Plata 925",
    featured: true,
    description:
      "Manilla artesanal de estilo limpio y contemporáneo con balines y medalla en plata ley 925 certificada. Ideal para combinar con relojes de acero.",
  },
  {
    name: "Dualidad 18K & 925",
    metal: "Oro 18K y Plata 925",
    subcategory: "Edición mixta oro y plata",
    material: "Cordón azul marino · Balines oro 18K y plata 925",
    color: "Azul, oro 18K y plata 925",
    priceAmount: null,
    tag: "Oro + Plata",
    featured: true,
    description:
      "Equilibrio perfecto entre el brillo cálido del oro 18K y la sobriedad de la plata ley 925, ambos 100% certificados y tejidos a mano.",
  },
  {
    name: "Cruz Serena 18K",
    metal: "Oro 18K",
    subcategory: "Con dije central oro 18K",
    material: "Cordón tejido · Componentes oro 18K",
    color: "Negro carbón y oro",
    priceAmount: null,
    tag: "Oro 18K",
    description:
      "Manilla de significado sereno con cruz central y balines equilibrados en oro 18K sobre cordón de alta resistencia.",
  },
  {
    name: "Cruz Brisa 925",
    metal: "Plata 925",
    subcategory: "Con dije central plata 925",
    material: "Cordón azul · Cruz y balines plata 925",
    color: "Azul noche y plata 925",
    priceAmount: 148000,
    tag: "Plata 925",
    description:
      "Cruz central y balines graduados elaborados en plata ley 925 100% certificada sobre tejido artesanal resistente.",
  },
  {
    name: "Corazón Áureo 18K",
    metal: "Oro 18K",
    subcategory: "Con dije central oro 18K",
    material: "Cordón tejido · Balines y corazón oro 18K",
    color: "Vino y dorado",
    priceAmount: 389000,
    tag: "Oro 18K",
    description:
      "Composición delicada protagonizada por un dije de corazón acompañado de balines graduados en oro de 18K.",
  },
  {
    name: "Nudo Imperial 18K",
    metal: "Oro 18K",
    subcategory: "Tejido macramé oro 18K",
    material: "Cordón tejido · Balines oro 18K",
    color: "Negro y oro 18K",
    priceAmount: null,
    tag: "Personalizable",
    featured: true,
    description:
      "Tejido artesanal firme con secuencia simétrica de balines en oro 18K y separadores dorados.",
  },
  {
    name: "Obsidiana 925",
    metal: "Plata 925",
    subcategory: "Tejida en plata 925",
    material: "Acrílico negro · Balines plata 925",
    color: "Negro mate y plata 925",
    priceAmount: 129000,
    tag: "Personalizable",
    description:
      "Diseño masculino y versátil que combina acrílico negro satinado con balines en plata ley 925 certificada.",
  },
  {
    name: "Fe Verde 18K",
    metal: "Oro 18K",
    subcategory: "Protección y estilo",
    material: "Acrílico verde · Componentes oro 18K",
    color: "Verde bosque y oro",
    priceAmount: 345000,
    tag: "Oro 18K",
    description:
      "Tonalidad verde oliva combinada con balines dorados en oro 18K para un aire fresco y distinguido.",
  },
  {
    name: "Vínculo Rojo 925",
    metal: "Plata 925",
    subcategory: "Protección en plata 925",
    material: "Cordón rojo · Balines y corazón plata 925",
    color: "Rojo carmesí y plata 925",
    priceAmount: 138000,
    tag: "Plata 925",
    description:
      "Tradicional hilo rojo de intención elevado con balines y detalle central en plata ley 925 certificada.",
  },
  {
    name: "Vínculo Rojo 18K",
    metal: "Oro 18K",
    subcategory: "Protección en oro 18K",
    material: "Cordón rojo · Balines oro 18K",
    color: "Rojo carmesí y oro",
    priceAmount: 315000,
    tag: "Personalizable",
    description:
      "Hilo rojo de intención tradicional elevado con detalles en oro de 18 quilates terminados a mano.",
  },
  {
    name: "Alba Plata 925",
    metal: "Plata 925",
    subcategory: "Luminosa en plata 925",
    material: "Acrílico blanco · Componentes plata 925",
    color: "Blanco marfil y plata 925",
    priceAmount: 142000,
    tag: "Plata 925",
    description:
      "Combinación minimalista en blanco marfil con balines y separadores en plata ley 925 certificada.",
  },
  {
    name: "Devoción 18K",
    metal: "Oro 18K",
    subcategory: "Con dije central oro 18K",
    material: "Cordón beige · Virgen y balines oro 18K",
    color: "Beige arena y oro",
    priceAmount: null,
    tag: "Oro 18K",
    description:
      "Manilla artesanal con dije central de Virgen y balines en oro 18K, ajustable a la medida de tu muñeca.",
  },
  {
    name: "Órbita Mixta",
    metal: "Oro 18K y Plata 925",
    subcategory: "Doble balance oro y plata",
    material: "Acrílico negro · Balines oro 18K y plata 925",
    color: "Negro, oro 18K y plata 925",
    priceAmount: null,
    tag: "Oro + Plata",
    description:
      "Secuencia bicolor de gran presencia alternando balines en oro 18K y plata ley 925, ideal para relojes bicolor.",
  },
];

interface AccessorySeed {
  name: string;
  metal?: PreciousMetal;
  subcategory: string;
  material: string;
  color: string;
  priceAmount: number | null;
  tag?: string;
  featured?: boolean;
  optionLabel: string;
  options: string[];
  image: string;
  description: string;
}

const accessorySpecs: AccessorySeed[] = [
  {
    name: "Cadena Eslabón Fino 18K",
    metal: "Oro 18K",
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
    name: "Cadena Eslabón Plata 925",
    metal: "Plata 925",
    subcategory: "Cadenas",
    material: "Plata 925 · Eslabón italiano",
    color: "Plata brillante 925",
    priceAmount: 165000,
    tag: "Plata 925",
    featured: true,
    optionLabel: "Largo",
    options: ["45 cm", "50 cm", "55 cm", "60 cm"],
    image: PRODUCT_PHOTOS[7],
    description:
      "Cadena en plata ley 925 de acabado espejo, resistente para uso diario y perfecta para acompañar relojes de acero.",
  },
  {
    name: "Anillo Sello Aureo 18K",
    metal: "Oro 18K",
    subcategory: "Anillos",
    material: "Oro 18K · Acabado pulido",
    color: "Dorado espejo",
    priceAmount: null,
    tag: "Oro 18K",
    optionLabel: "Talla",
    options: ["Talla 6", "Talla 7", "Talla 8", "Talla 9", "Por confirmar"],
    image: PRODUCT_PHOTOS[7],
    description:
      "Anillo tipo sello de líneas sobrias y superficie pulida. Un acento contemporáneo que complementa relojes y manillas.",
  },
  {
    name: "Anillo Sello Plata 925",
    metal: "Plata 925",
    subcategory: "Anillos",
    material: "Plata 925 · Acabado pulido",
    color: "Plata pulida",
    priceAmount: 145000,
    tag: "Plata 925",
    optionLabel: "Talla",
    options: ["Talla 6", "Talla 7", "Talla 8", "Talla 9", "Por confirmar"],
    image: PRODUCT_PHOTOS[6],
    description:
      "Anillo sello minimalista elaborado en plata ley 925 certificada con superficie lisa de alto brillo.",
  },
  {
    name: "Dije Medalla Solar 18K",
    metal: "Oro 18K",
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
    metal: "Oro 18K",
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
    name: "Combo Reloj CURREN + Manilla Oro 18K",
    metal: "Oro 18K",
    subcategory: "Combos de regalo",
    material: "Reloj CURREN acero · Manilla balines oro 18K",
    color: "Negro y oro 18K",
    priceAmount: null,
    tag: "Combo regalo",
    featured: true,
    optionLabel: "Talla manilla",
    options: ["16 cm", "17 cm", "18 cm", "19 cm", "Ajustable"],
    image: "/images/relojes/curren-8363-bicolor-negro-oro.jpg",
    description:
      "Combo curado por nuestra boutique con reloj CURREN, manilla artesanal en oro 18K certificado, tarjeta de autenticidad y caja de regalo.",
  },
  {
    name: "Combo Reloj CURREN + Manilla Plata 925",
    metal: "Plata 925",
    subcategory: "Combos de regalo",
    material: "Reloj CURREN acero · Manilla balines plata 925",
    color: "Acero, negro y plata 925",
    priceAmount: null,
    tag: "Combo regalo",
    featured: true,
    optionLabel: "Talla manilla",
    options: ["16 cm", "17 cm", "18 cm", "19 cm", "Ajustable"],
    image: "/images/relojes/curren-8440-octagonal-acero-negro.jpg",
    description:
      "Combinación sobria con reloj CURREN en acero plateado, manilla tejida en plata ley 925 certificada, tarjeta física de autenticidad y estuche.",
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
    name: "Kit de Limpieza & Paño Joyero",
    subcategory: "Accesorios de cuidado",
    material: "Microfibra tratada · Estuche compacto",
    color: "Crema y negro",
    priceAmount: 48000,
    optionLabel: "Presentación",
    options: ["Estándar"],
    image: PRODUCT_PHOTOS[7],
    description:
      "Paño profesional para mantener el brillo natural del oro 18K, la plata 925, el acero y los cristales de tus relojes.",
  },
];

const BRACELETS: Product[] = braceletSpecs.map((item, i): Product => ({
  id: 100 + i + 1,
  metal: item.metal,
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
    { label: "Certificación", value: `${item.metal} · Material 100% certificado` },
    { label: "Respaldo incluido", value: "Tarjeta física de autenticidad entregada con tu compra" },
    { label: "Materiales", value: item.material },
    { label: "Color", value: item.color },
    { label: "Elaboración", value: "Tejido artesanal hecho a mano en Colombia" },
    { label: "Talla", value: "Ajustable o fabricada a la medida de tu muñeca" },
  ],
  description: `${item.description} Incluye tarjeta física que avala la autenticidad del material 100% certificado.`,
  careNote:
    "Evita contacto directo con químicos abrasivos, cloro o perfumes. Guárdala por separado junto a su tarjeta de certificación para conservar su brillo.",
  optionLabel: "Talla de muñeca",
  options: ["15 cm", "16 cm", "17 cm", "18 cm", "19 cm", "Ajustable"],
  tag: item.tag,
  ref: `AU-M${String(i + 1).padStart(3, "0")}`,
  featured: item.featured,
}));

const ACCESSORIES: Product[] = accessorySpecs.map((item, i): Product => ({
  id: 200 + i + 1,
  metal: item.metal,
  name: item.name,
  category: "Accesorio",
  subcategory: item.subcategory,
  material: item.material,
  color: item.color,
  priceAmount: item.priceAmount,
  priceLabel: item.priceAmount ? formatCOP(item.priceAmount) : "Consultar precio",
  image: item.image,
  gallery: [item.image, PRODUCT_PHOTOS[6], PRODUCT_PHOTOS[7]],
  specs: item.metal
    ? [
        { label: "Certificación", value: `${item.metal} · Material 100% certificado` },
        {
          label: "Respaldo incluido",
          value: "Tarjeta física de autenticidad entregada al momento de la compra",
        },
        { label: "Materiales", value: item.material },
        { label: "Color", value: item.color },
        { label: "Entrega", value: "Envíos a toda Colombia · Empaque de presentación AUREO" },
      ]
    : undefined,
  description: item.metal
    ? `${item.description} Material 100% certificado, entregado con su tarjeta física de autenticidad.`
    : item.description,
  careNote:
    "Guarda cada accesorio en su bolsa o estuche individual y límpialo suavemente con paño seco después de cada uso.",
  optionLabel: item.optionLabel,
  options: item.options,
  tag: item.tag,
  ref: `AU-A${String(i + 1).padStart(3, "0")}`,
  featured: item.featured,
}));

export const PRODUCTS: Product[] = [...CURREN_WATCHES, ...BRACELETS, ...ACCESSORIES];

export const COMBO_PRODUCTS: Product[] = ACCESSORIES.filter(
  (item) => item.subcategory === "Combos de regalo",
);

export const FEATURED_PRODUCTS: Product[] = [
  CURREN_WATCHES[0], // CURREN 8440 Octagonal
  BRACELETS[0], // Eclipse 18K
  BRACELETS[1], // Luna Plata 925
  CURREN_WATCHES[2], // CURREN 8355 Ejecutivo
  BRACELETS[2], // Dualidad 18K & 925
  ACCESSORIES[0], // Cadena Eslabón Fino 18K
  ACCESSORIES[1], // Cadena Eslabón Plata 925
  CURREN_WATCHES[1], // CURREN 8442 Tonneau Silicona
];
