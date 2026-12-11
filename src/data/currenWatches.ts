import type { Product, ProductSpec, ProductVariant } from "../types";

interface CurrenWatchInput {
  id: number;
  ref: string;
  name: string;
  subcategory: string;
  material: string;
  color: string;
  tag?: string;
  featured?: boolean;
  description: string;
  variants: ProductVariant[];
  specs: {
    caseDiameter: string;
    caseThickness: string;
    bandWidth: string;
    bandLength: string;
    bandMaterial: string;
    movement: string;
    functions: string;
  };
}

const WATCH_CARE_NOTE =
  "Resistencia al agua 3 ATM (salpicaduras y lluvia ligera; no apto para ducha, piscina ni inmersión). Evita perfumes directos sobre el pulso y límpialo con un paño seco de microfibra.";

function buildWatchSpecs(ref: string, s: CurrenWatchInput["specs"]): ProductSpec[] {
  return [
    { label: "Marca", value: "CURREN Original" },
    { label: "Referencia", value: ref },
    { label: "Movimiento", value: s.movement },
    { label: "Diámetro de caja", value: s.caseDiameter },
    { label: "Grosor de caja", value: s.caseThickness },
    { label: "Ancho / largo de pulso", value: `${s.bandWidth} · ${s.bandLength}` },
    { label: "Material del pulso", value: s.bandMaterial },
    { label: "Cristal", value: "Mineral Hardlex resistente a rayaduras" },
    { label: "Resistencia al agua", value: "3 ATM / 30 m (salpicaduras y lluvia)" },
    { label: "Funciones", value: s.functions },
  ];
}

const CURREN_CATALOG_ITEMS: CurrenWatchInput[] = [
  {
    id: 1,
    ref: "CURREN 8440",
    name: "CURREN 8440 · Octagonal Acero",
    subcategory: "Ejecutivo Octagonal",
    material: "Acero inoxidable · Caja aleación octogonal",
    color: "Acero / Negro · Dorado / Blanco",
    tag: "Destacado",
    featured: true,
    description:
      "Reloj de caja octogonal inspirada en la alta relojería integrada, con esfera texturizada en relieve cuadriculado, tres subesferas de cronógrafo (3-6-9), fechador a las 4:30 y brazalete metálico cepillado.",
    variants: [
      { label: "Acero plateado · Dial negro", image: "/images/relojes/curren-8440-octagonal-acero-negro.jpg" },
      { label: "Dorado completo · Dial blanco", image: "/images/relojes/curren-8440-octagonal-dorado-blanco.jpg" },
    ],
    specs: {
      caseDiameter: "44 mm",
      caseThickness: "12 mm",
      bandWidth: "22 mm",
      bandLength: "230 mm",
      bandMaterial: "Acero inoxidable con broche desplegable",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo funcional 3 subesferas, calendario (fecha) y manecillas luminosas",
    },
  },
  {
    id: 2,
    ref: "CURREN 8442",
    name: "CURREN 8442 · Tonneau Silicona",
    subcategory: "Deportivo Tonneau",
    material: "Silicona deportiva · Caja aleación con tornillos",
    color: "Blanco / Azul-Dorado · Negro / Oro rosa",
    tag: "Nuevo",
    featured: true,
    description:
      "Diseño deportivo de alto impacto con caja tipo tonneau de cuatro tornillos visibles, carátula multicapa de estética mecánica, cronógrafo con décimas de segundo y correa de silicona grabada CURREN.",
    variants: [
      { label: "Silicona blanca · Caja azul y dorado", image: "/images/relojes/curren-8442-tonneau-silicona-blanca.jpg" },
      { label: "Silicona negra · Caja negra y oro rosa", image: "/images/relojes/curren-8442-tonneau-silicona-negra.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "15 mm",
      bandWidth: "25 mm",
      bandLength: "240 mm",
      bandMaterial: "Silicona de alta resistencia con hebilla metálica",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo (1/10 seg, seg, min), fechador automático y detalles luminosos",
    },
  },
  {
    id: 3,
    ref: "CURREN 8355",
    name: "CURREN 8355 · Ejecutivo Acero",
    subcategory: "Ejecutivo Cronógrafo",
    material: "Acero inoxidable · Caja aleación",
    color: "7 combinaciones disponibles",
    tag: "Más pedido",
    featured: true,
    description:
      "Uno de los cronógrafos ejecutivos más versátiles de CURREN. Combina bisel delgado estilizado, dial con acabado cepillado solar, tres subesferas funcionales (3-6-9), fechador a las 4:30 y pulso sólido de acero inoxidable.",
    variants: [
      { label: "Bicolor acero-oro · Dial negro", image: "/images/relojes/curren-8355-bicolor-negro-oro.jpg" },
      { label: "Acero plateado · Dial azul rey", image: "/images/relojes/curren-8355-acero-azul-rey.jpg" },
      { label: "Pulso negro · Caja dorada · Dial negro", image: "/images/relojes/curren-8355-negro-dorado.jpg" },
      { label: "Pulso negro · Caja dorada · Dial champagne", image: "/images/relojes/curren-8355-negro-champagne.jpg" },
      { label: "Pulso azul · Oro rosa · Dial blanco", image: "/images/relojes/curren-8355-azul-blanco-oro-rosa.jpg" },
      { label: "Pulso negro · Oro rosa · Dial blanco", image: "/images/relojes/curren-8355-negro-blanco-oro-rosa.jpg" },
      { label: "Acero plateado · Dial gris oliva", image: "/images/relojes/curren-8355-acero-gris-oliva.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "13 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable con broche de seguridad",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo de 3 subesferas, indicador 24h, calendario y manecillas luminiscentes",
    },
  },
  {
    id: 4,
    ref: "CURREN 8363",
    name: "CURREN 8363 · Taquímetro Acero",
    subcategory: "Cronógrafo Clásico",
    material: "Acero inoxidable · Bisel taquimétrico",
    color: "6 combinaciones disponibles",
    tag: "Clásico",
    featured: true,
    description:
      "Cronógrafo robusto con bisel taquimétrico exterior, marcadores metálicos de gran presencia, subesferas verticales 12-9-6, fechador a las 3 y brazalete de acero inoxidable de tres eslabones.",
    variants: [
      { label: "Bicolor acero-oro · Dial negro", image: "/images/relojes/curren-8363-bicolor-negro-oro.jpg" },
      { label: "Pulso negro · Caja oro rosa · Dial negro", image: "/images/relojes/curren-8363-negro-oro-rosa.jpg" },
      { label: "Pulso azul oscuro · Oro rosa · Dial azul", image: "/images/relojes/curren-8363-azul-oro-rosa.jpg" },
      { label: "Acero plateado · Bisel y dial azul", image: "/images/relojes/curren-8363-acero-azul-plata.jpg" },
      { label: "Acero plateado · Bisel y dial negro", image: "/images/relojes/curren-8363-acero-negro.jpg" },
      { label: "Pulso negro · Caja oro rosa · Detalle cobre", image: "/images/relojes/curren-8363-negro-cobre.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable con cierre plegable",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo (1/10 seg, min, seg), calendario a las 3 y bisel taquimétrico",
    },
  },
  {
    id: 5,
    ref: "CURREN 8329",
    name: "CURREN 8329 · Legend Cuero",
    subcategory: "Casual Militar Cuero",
    material: "Cuero · Placa metálica CURREN · Caja aleación",
    color: "Negro · Café · Azul / Oro rosa",
    tag: "Más pedido",
    featured: true,
    description:
      "Clásico cronógrafo masculino CURREN con números arábigos grandes 12 y 6, escala taquimétrica interior, subesferas de cronógrafo y 24 horas, acompañado de correa en cuero con placa metálica grabada.",
    variants: [
      { label: "Cuero café · Caja gris y oro rosa · Dial negro", image: "/images/relojes/curren-8329-cuero-cafe.jpg" },
      { label: "Cuero negro · Caja dorada · Dial negro", image: "/images/relojes/curren-8329-cuero-negro-dorado.jpg" },
      { label: "Cuero negro · Caja azul y oro rosa · Dial azul", image: "/images/relojes/curren-8329-cuero-azul-oro-rosa.jpg" },
      { label: "Cuero negro · Azul y oro rosa (vista detalle)", image: "/images/relojes/curren-8329-cuero-azul-detalle.jpg" },
      { label: "Cuero negro · Caja plata · Dial negro-plata", image: "/images/relojes/curren-8329-cuero-negro-plata.jpg" },
    ],
    specs: {
      caseDiameter: "48 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Cuero texturizado con placa metálica y hebilla",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo 3 subesferas, indicador 24h, calendario completo y luminiscencia",
    },
  },
  {
    id: 6,
    ref: "CURREN 8329-M",
    name: "CURREN 8329-M · Legend Acero Azul",
    subcategory: "Deportivo Acero",
    material: "Acero inoxidable pavonado · Caja aleación",
    color: "Negro pavonado y azul rey",
    description:
      "Versión con brazalete metálico oscuro del icónico estilo Legend con marcador 12 protagónico, esfera azul profunda con contraste rojo en subesfera inferior y pulsador superior acentuado.",
    variants: [
      { label: "Acero negro · Dial azul y detalles rojos", image: "/images/relojes/curren-8329m-acero-azul.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable pavonado",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo 3 subesferas, calendario y marcador 12 sobredimensionado",
    },
  },
  {
    id: 7,
    ref: "CURREN 8464",
    name: "CURREN 8464 · World Time Silicona",
    subcategory: "Deportivo Viajero",
    material: "Silicona deportiva · Caja aleación",
    color: "Negro / Blanco · Azul / Oro rosa · Negro / Oro rosa",
    tag: "Nuevo",
    featured: true,
    description:
      "Reloj deportivo con anillo interno de ciudades del mundo (LON, PAR, DXB, NYC, LAX), dial texturizado en relieve, tres subesferas 3-6-9 con aros contrastantes y correa flexible en silicona.",
    variants: [
      { label: "Silicona negra · Caja dorada · Dial blanco", image: "/images/relojes/curren-8464-worldtime-negro-blanco.jpg" },
      { label: "Silicona azul · Oro rosa · Dial azul", image: "/images/relojes/curren-8464-worldtime-silicona-azul.jpg" },
      { label: "Silicona negra · Oro rosa · Dial negro", image: "/images/relojes/curren-8464-worldtime-silicona-negra.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Silicona suave antialérgica con hebilla metálica",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Anillo decorativo de ciudades mundiales, cronógrafo 3 subesferas y calendario",
    },
  },
  {
    id: 8,
    ref: "CURREN 8443",
    name: "CURREN 8443 · Tactical Silicona",
    subcategory: "Deportivo Urbano",
    material: "Silicona ranurada · Bisel metálico facetado",
    color: "Negro · Azul · Verde bosque · Gris taupe",
    tag: "Deportivo",
    description:
      "Cronógrafo liviano de uso diario con bisel metálico facetado de cuatro muescas, cronógrafo de tres subesferas (12-9-6), fechador a las 4:30 y correa de silicona ranurada resistente al sudor.",
    variants: [
      { label: "Silicona negra · Oro rosa · Dial negro", image: "/images/relojes/curren-8443-silicona-negra.jpg" },
      { label: "Silicona azul marino · Oro rosa · Dial azul", image: "/images/relojes/curren-8443-silicona-azul.jpg" },
      { label: "Silicona verde bosque · Acero · Dial verde", image: "/images/relojes/curren-8443-silicona-verde.jpg" },
      { label: "Silicona gris taupe · Acero · Dial negro", image: "/images/relojes/curren-8443-silicona-gris.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Silicona ranurada de alta durabilidad",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo 3 subesferas, fechador a las 4:30 y agujas luminosas",
    },
  },
  {
    id: 9,
    ref: "CURREN 8395",
    name: "CURREN 8395 · Racing Taquímetro",
    subcategory: "Racing Acero",
    material: "Acero inoxidable · Bisel taquimétrico negro",
    color: "Azul-Rojo · Azul-Dorado · Verde · Negro-Plata",
    description:
      "Estética automovilística con bisel taquimétrico negro, franja diagonal deportiva a las 2 en punto, ventana de fecha ubicada sobre el logo a las 3 y brazalete sólido de acero inoxidable.",
    variants: [
      { label: "Pulso negro · Oro rosa · Dial azul-rojo", image: "/images/relojes/curren-8395-negro-azul-rojo.jpg" },
      { label: "Pulso negro · Oro rosa · Dial azul-dorado", image: "/images/relojes/curren-8395-negro-azul-dorado.jpg" },
      { label: "Pulso negro · Bisel negro · Dial verde", image: "/images/relojes/curren-8395-negro-verde.jpg" },
      { label: "Acero plateado · Bisel negro · Dial bicolor", image: "/images/relojes/curren-8395-acero-negro-plata.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "245 mm",
      bandMaterial: "Acero inoxidable de 3 eslabones",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo (1/10 seg, min, seg), calendario a las 3 y escala taquimétrica",
    },
  },
  {
    id: 10,
    ref: "CURREN 8402",
    name: "CURREN 8402 · Cronógrafo Multicolor",
    subcategory: "Sport Acero",
    material: "Acero inoxidable · Bisel graduado 05-60",
    color: "5 combinaciones disponibles",
    tag: "Juvenil",
    description:
      "Cronógrafo audaz con bisel numérico 05-60, arco semicircular de contraste rodeando la subesfera de las 9, pulsador superior resaltado y gran legibilidad deportiva.",
    variants: [
      { label: "Acero plateado · Dial negro-azul-rojo", image: "/images/relojes/curren-8402-acero-azul-rojo.jpg" },
      { label: "Acero gris · Dial verde-negro y arco rojo", image: "/images/relojes/curren-8402-gris-verde-rojo.jpg" },
      { label: "Acero plateado · Dial negro y arco celeste", image: "/images/relojes/curren-8402-acero-negro-celeste.jpg" },
      { label: "Pulso azul · Oro rosa · Dial azul-rojo", image: "/images/relojes/curren-8402-azul-oro-rosa-rojo.jpg" },
      { label: "Pulso negro · Dial verde esmeralda-rojo", image: "/images/relojes/curren-8402-negro-verde-rojo.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable con broche desplegable",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo 3 subesferas (12-9-6), fechador a las 4:30 y acentos luminosos",
    },
  },
  {
    id: 11,
    ref: "CURREN 8399",
    name: "CURREN 8399 · Bisel Relieve Acero",
    subcategory: "Sport Lujo Acero",
    material: "Acero inoxidable · Bisel con relieve 55-45-35-25",
    color: "Negro-Oro rosa · Azul-Oro rosa · Verde esmeralda",
    description:
      "Presencia imponente con bisel grabado con numeración en relieve (55, 45, 35, 25), esfera con trama geométrica cuadriculada, cronógrafo de tres subesferas y brazalete de acero inoxidable.",
    variants: [
      { label: "Pulso negro · Oro rosa · Dial negro", image: "/images/relojes/curren-8399-negro-oro-rosa.jpg" },
      { label: "Pulso azul · Oro rosa · Dial azul", image: "/images/relojes/curren-8399-azul-oro-rosa.jpg" },
      { label: "Acero plateado · Bisel verde · Dial verde-rojo", image: "/images/relojes/curren-8399-acero-verde-rojo.jpg" },
      { label: "Acero plateado · Bisel negro · Dial verde", image: "/images/relojes/curren-8399-acero-verde-negro.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable con cierre de seguridad",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo 1/10 seg + min + seg, fechador a las 4:30 y agujas luminosas",
    },
  },
  {
    id: 12,
    ref: "CURREN 8391",
    name: "CURREN 8391 · Puente Metálico Acero",
    subcategory: "Deportivo Industrial",
    material: "Acero inoxidable · Bisel taquimétrico",
    color: "Negro-Rojo · Azul marino · Verde esmeralda · Negro-Plata",
    description:
      "Diseño industrial con puente metálico central uniendo las tres subesferas (9-6-3), bisel taquimétrico en color a juego con el dial y brazalete pulido en acero inoxidable.",
    variants: [
      { label: "Acero plateado · Dial negro con acentos rojos", image: "/images/relojes/curren-8391-acero-negro-rojo.jpg" },
      { label: "Acero plateado · Dial azul marino", image: "/images/relojes/curren-8391-acero-azul-marino.jpg" },
      { label: "Acero plateado · Bisel y dial verde esmeralda", image: "/images/relojes/curren-8391-acero-verde.jpg" },
      { label: "Acero plateado · Dial negro-plata", image: "/images/relojes/curren-8391-acero-negro-plata.jpg" },
    ],
    specs: {
      caseDiameter: "46 mm",
      caseThickness: "13 mm",
      bandWidth: "22 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable con broche plegable",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo 3 subesferas (9-6-3), calendario y bisel taquimétrico",
    },
  },
  {
    id: 13,
    ref: "CURREN 8415",
    name: "CURREN 8415 · Arco Chronograph Acero",
    subcategory: "Sport Acero",
    material: "Acero inoxidable · Caja oro rosa",
    color: "Negro / Oro rosa · Azul / Oro rosa",
    description:
      "Reloj cronógrafo de líneas modernas distinguido por su arco rojo vertical «CHRONOGRAPH» en el costado izquierdo, ventana de fecha enmarcada a las 3 y acabado metálico oscuro con bisel oro rosa.",
    variants: [
      { label: "Pulso negro · Oro rosa · Dial negro", image: "/images/relojes/curren-8415-negro-arco-rojo.jpg" },
      { label: "Pulso azul oscuro · Oro rosa · Dial azul", image: "/images/relojes/curren-8415-azul-arco-rojo.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable pavonado",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo 3 subesferas (12-9-6), calendario a las 3 y manecillas luminosas",
    },
  },
  {
    id: 14,
    ref: "CURREN 8412",
    name: "CURREN 8412 · Calado Semi-Esqueleto",
    subcategory: "Semi-Esqueleto",
    material: "Cuero o Acero inoxidable · Dial calado",
    color: "Cuero miel · Cuero café · Acero gris pavonado",
    tag: "Edición especial",
    description:
      "Carátula semi-esqueleto con arquitectura calada a la vista y anillo taquimétrico perimetral. Disponible en ediciones de cuero con placa metálica CURREN y en versión con brazalete de acero gris pavonado.",
    variants: [
      { label: "Cuero miel · Oro rosa · Dial calado claro", image: "/images/relojes/curren-8412-esqueleto-cuero-miel.jpg" },
      { label: "Cuero café oscuro · Bronce · Dial calado humo", image: "/images/relojes/curren-8412-esqueleto-cuero-cafe.jpg" },
      { label: "Acero gris pavonado · Dial calado oscuro", image: "/images/relojes/curren-8412-esqueleto-acero-gris.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Cuero cosido con placa CURREN o acero inoxidable (según variante)",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Diseño calado multicapa, cronógrafo funcional 3 subesferas y calendario",
    },
  },
  {
    id: 15,
    ref: "CURREN 8380",
    name: "CURREN 8380 · Sport Elegance Cuero",
    subcategory: "Casual Cuero",
    material: "Cuero con pespunte · Placa CURREN · Aleación",
    color: "Negro-Rojo · Negro-Azul · Café-Azul cielo · Taupe",
    description:
      "Equilibrio perfecto entre lo casual y lo deportivo: correa en cuero con costura contrastante y placa metálica grabada, pulsador superior de acento, tres subesferas 12-9-6 y fechador a las 4:30.",
    variants: [
      { label: "Cuero negro · Oro rosa · Dial negro-rojo", image: "/images/relojes/curren-8380-cuero-negro-rojo.jpg" },
      { label: "Cuero negro · Acero · Dial negro-azul", image: "/images/relojes/curren-8380-cuero-negro-azul.jpg" },
      { label: "Cuero café · Acero · Dial azul cielo", image: "/images/relojes/curren-8380-cuero-cafe-azul-cielo.jpg" },
      { label: "Cuero taupe · Oro rosa · Dial café-naranja", image: "/images/relojes/curren-8380-cuero-taupe-naranja.jpg" },
    ],
    specs: {
      caseDiameter: "48 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Cuero con costura contrastante y hebilla de pasador",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo 3 subesferas (12-9-6), calendario a las 4:30 y agujas luminosas",
    },
  },
  {
    id: 16,
    ref: "CURREN 8324",
    name: "CURREN 8324 · Racing 8 Cuero",
    subcategory: "Racing Cuero",
    material: "Cuero negro costura blanca · Caja plateada",
    color: "Negro y blanco con acento rojo",
    description:
      "Inspirado en tableros de competición, destaca por su número «8» en rojo vibrante a las 8 en punto, subesfera superior de 1/10 de segundo y correa de cuero negro con pespunte blanco.",
    variants: [
      { label: "Cuero negro · Dial blanco con «8» rojo", image: "/images/relojes/curren-8324-cuero-negro-8-rojo.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Cuero negro con pespunte blanco",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo con subesfera 1/10 seg, segundero independiente y calendario",
    },
  },
  {
    id: 17,
    ref: "CURREN 8314",
    name: "CURREN 8314 · Militar Táctico Cuero",
    subcategory: "Militar Cuero",
    material: "Cuero café rojizo · Caja negra con protector de corona",
    color: "Café rojizo y negro carbón",
    description:
      "Reloj de estética militar con protector lateral de corona atornillado, marcadores 12-3-6-9 de alta visibilidad, detalles rojos deportivos y correa en cuero café con costura roja.",
    variants: [
      { label: "Cuero café rojizo · Caja negra · Dial táctico", image: "/images/relojes/curren-8314-militar-cuero-cafe.jpg" },
    ],
    specs: {
      caseDiameter: "48 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Cuero estilo vintage con costura roja",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo 3 subesferas, calendario a las 4:30 y protector de corona",
    },
  },
  {
    id: 18,
    ref: "CURREN 8291",
    name: "CURREN 8291 · Clásico Arábigo Cuero",
    subcategory: "Casual Cuero",
    material: "Cuero negro costura blanca · Caja plateada",
    color: "Negro y plata",
    description:
      "Diseño limpio y de rápida lectura con números 12, 3, 6 y 9 marcados en negro sobre esfera plateada, subesferas simétricas y correa de cuero negro con placa metálica CURREN.",
    variants: [
      { label: "Cuero negro · Dial plateado 12-3-6-9", image: "/images/relojes/curren-8291-cuero-negro-blanco.jpg" },
    ],
    specs: {
      caseDiameter: "46 mm",
      caseThickness: "13 mm",
      bandWidth: "22 mm",
      bandLength: "240 mm",
      bandMaterial: "Cuero negro con costura blanca",
      movement: "Cuarzo japonés multifunción",
      functions: "Subesferas simétricas, lectura rápida 12-3-6-9 y manecillas contrastantes",
    },
  },
  {
    id: 19,
    ref: "CURREN 8351",
    name: "CURREN 8351 · Arábigo Clásico Acero",
    subcategory: "Clásico Acero",
    material: "Acero inoxidable · Dial negro arábigo",
    color: "Acero plateado y negro",
    description:
      "Elegancia atemporal con numeración arábiga completa del 1 al 12 sobre esfera negra de contraste nítido, tres subesferas de cronógrafo (9-6-3), fechador a las 4:30 y brazalete de acero inoxidable.",
    variants: [
      { label: "Acero plateado · Dial negro números 1-12", image: "/images/relojes/curren-8351-arabigo-acero-negro.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "13 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable con broche de seguridad",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Numeración arábiga 1-12, cronógrafo 3 subesferas y calendario",
    },
  },
  {
    id: 20,
    ref: "CURREN 8455",
    name: "CURREN 8455 · Brújula Navegación Acero",
    subcategory: "Aventura Acero",
    material: "Acero inoxidable · Bisel interno de brújula",
    color: "Acero plateado y azul noche",
    description:
      "Inspirado en instrumentos de exploración, incorpora escala interna con rosa de los vientos (N, NNE, ENE, E, S, W y grados 030°-330°), esfera azul noche, cronógrafo y pulso de acero inoxidable.",
    variants: [
      { label: "Acero plateado · Dial azul noche brújula", image: "/images/relojes/curren-8455-brujula-acero-azul.jpg" },
    ],
    specs: {
      caseDiameter: "46 mm",
      caseThickness: "14 mm",
      bandWidth: "22 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Anillo orientador de brújula, cronógrafo 3 subesferas (9-6-3) y calendario",
    },
  },
  {
    id: 21,
    ref: "CURREN 8405",
    name: "CURREN 8405 · Textura Blanca Acero",
    subcategory: "Lujo Deportivo Acero",
    material: "Acero inoxidable · Bisel con 4 pernos diagonales",
    color: "Acero plateado / Blanco · Dorado / Blanco",
    description:
      "Dial blanco microtexturizado de gran luminosidad enmarcado por bisel metálico pulido con detalles de pernos diagonales, cronógrafo vertical de tres subesferas y calendario a las 3.",
    variants: [
      { label: "Acero plateado · Dial blanco y agujas rojas", image: "/images/relojes/curren-8405-acero-blanco-rojo.jpg" },
      { label: "Dorado completo · Dial blanco y aros dorados", image: "/images/relojes/curren-8405-dorado-blanco.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable pulido",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo 3 subesferas (12-9-6), fechador a las 3 y dial texturizado",
    },
  },
  {
    id: 22,
    ref: "CURREN 8422",
    name: "CURREN 8422 · Panda Deportivo Acero",
    subcategory: "Panda Cronógrafo",
    material: "Acero inoxidable · Bisel negro deportivo",
    color: "Blanco y negro con pulso plateado",
    description:
      "Contraste tipo «Panda» de alta legibilidad que combina esfera blanca texturizada, bisel exterior negro graduado, aros oscuros en las subesferas y brazalete sólido de acero inoxidable.",
    variants: [
      { label: "Bisel numérico negro · Dial blanco panda", image: "/images/relojes/curren-8422-panda-blanco-negro.jpg" },
      { label: "Bisel taquímetro · Dial blanco contraste negro", image: "/images/relojes/curren-8422-panda-blanco-taquimetro.jpg" },
      { label: "Dial blanco-negro · Pulsador superior rojo", image: "/images/relojes/curren-8422-panda-acero-pulsador-rojo.jpg" },
    ],
    specs: {
      caseDiameter: "47 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable con broche de seguridad",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo funcional 3 subesferas, calendario y alto contraste visual",
    },
  },
  {
    id: 23,
    ref: "CURREN 8459",
    name: "CURREN 8459 · Fuerza Dorada / Obsidiana",
    subcategory: "Sport Lujo Acero",
    material: "Acero inoxidable · Caja robusta",
    color: "Dorado / Negro · Negro / Oro rosa",
    tag: "Destacado",
    description:
      "Reloj de presencia sólida y líneas arquitectónicas con barra metálica horizontal sobre el logo CURREN, bisel negro de alto contraste y subesferas con aros dorados u oro rosa.",
    variants: [
      { label: "Dorado · Bisel negro · Dial negro-dorado", image: "/images/relojes/curren-8459-dorado-negro.jpg" },
      { label: "Dorado brillante · Detalles ámbar", image: "/images/relojes/curren-8459-dorado-ambar.jpg" },
      { label: "Acero oscuro · Caja oro rosa · Dial negro", image: "/images/relojes/curren-8459-negro-oro-rosa.jpg" },
    ],
    specs: {
      caseDiameter: "48 mm",
      caseThickness: "14 mm",
      bandWidth: "24 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable con acabado pulido/cepillado",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo 3 subesferas, calendario y detalles metálicos en relieve",
    },
  },
  {
    id: 24,
    ref: "CURREN 8360",
    name: "CURREN 8360 · Minimal Sport Acero",
    subcategory: "Ejecutivo Sport",
    material: "Acero inoxidable · Bisel fino",
    color: "Negro-Dorado · Gris plata · Café-Oro rosa",
    description:
      "Silueta más sobria y refinada dentro de la línea cronógrafo CURREN, con bisel limpio, índices estilizados, tres subesferas 12-9-6 y fechador a las 4:30. Ideal para oficina o eventos.",
    variants: [
      { label: "Pulso negro · Caja dorada · Segundero rojo", image: "/images/relojes/curren-8360-negro-dorado-rojo.jpg" },
      { label: "Pulso negro · Caja dorada · Aros dorados", image: "/images/relojes/curren-8360-negro-dorado.jpg" },
      { label: "Acero plateado · Dial gris plata", image: "/images/relojes/curren-8360-acero-gris-plata.jpg" },
      { label: "Acero y oro rosa · Dial café oscuro", image: "/images/relojes/curren-8360-acero-cafe-oro-rosa.jpg" },
    ],
    specs: {
      caseDiameter: "46 mm",
      caseThickness: "13 mm",
      bandWidth: "22 mm",
      bandLength: "240 mm",
      bandMaterial: "Acero inoxidable con broche desplegable",
      movement: "Cuarzo japonés cronógrafo",
      functions: "Cronógrafo 3 subesferas (12-9-6), calendario a las 4:30 y agujas luminosas",
    },
  },
];

export const CURREN_WATCHES: Product[] = CURREN_CATALOG_ITEMS.map((item) => ({
  id: item.id,
  brand: "CURREN",
  name: item.name,
  category: "Reloj",
  subcategory: item.subcategory,
  material: item.material,
  color: item.color,
  priceAmount: null,
  priceLabel: "Consultar precio",
  image: item.variants[0].image,
  gallery: item.variants.map((v) => v.image),
  variants: item.variants,
  specs: buildWatchSpecs(item.ref, item.specs),
  description: item.description,
  careNote: WATCH_CARE_NOTE,
  optionLabel: item.variants.length > 1 ? "Color / Variante" : "Presentación",
  options:
    item.variants.length > 1
      ? item.variants.map((v) => v.label)
      : [item.variants[0].label, "Con empaque de regalo"],
  tag: item.tag,
  ref: item.ref,
  featured: item.featured,
}));
