import type { BaseDesign, CordColor, Piece, PieceMeta, PieceType } from "../types";

export const PIECE_INFO: Record<PieceType, PieceMeta> = {
  "gold-sm": {
    name: "Balín oro 18K pequeño",
    short: "Oro P",
    subtitle: "Oro 18K certificado · 3 mm",
    metal: "gold",
  },
  "gold-md": {
    name: "Balín oro 18K mediano",
    short: "Oro M",
    subtitle: "Oro 18K certificado · 4 mm",
    metal: "gold",
  },
  "gold-lg": {
    name: "Balín oro 18K grande",
    short: "Oro G",
    subtitle: "Oro 18K certificado · 5 mm",
    metal: "gold",
  },
  "silver-sm": {
    name: "Balín plata 925 pequeño",
    short: "Plata P",
    subtitle: "Plata 925 certificada · 3 mm",
    metal: "silver",
  },
  "silver-md": {
    name: "Balín plata 925 mediano",
    short: "Plata M",
    subtitle: "Plata 925 certificada · 4 mm",
    metal: "silver",
  },
  "silver-lg": {
    name: "Balín plata 925 grande",
    short: "Plata G",
    subtitle: "Plata 925 certificada · 5 mm",
    metal: "silver",
  },
  "acrylic-black": { name: "Acrílico negro", short: "Negro", subtitle: "Cuenta satinada" },
  "acrylic-red": { name: "Acrílico rojo", short: "Rojo", subtitle: "Cuenta pulida" },
  "acrylic-white": { name: "Acrílico blanco", short: "Blanco", subtitle: "Cuenta marfil" },
  "acrylic-green": { name: "Acrílico verde", short: "Verde", subtitle: "Cuenta oliva" },
  separator: {
    name: "Separador oro 18K",
    short: "Sep. Oro",
    subtitle: "Detalle oro 18K",
    metal: "gold",
  },
  "silver-separator": {
    name: "Separador plata 925",
    short: "Sep. Plata",
    subtitle: "Detalle plata 925",
    metal: "silver",
  },
  cross: {
    name: "Cruz central oro 18K",
    short: "Cruz 18K",
    subtitle: "Dije certificado 18K",
    metal: "gold",
  },
  heart: {
    name: "Corazón central oro 18K",
    short: "Corazón 18K",
    subtitle: "Dije certificado 18K",
    metal: "gold",
  },
  virgin: {
    name: "Virgen oro 18K",
    short: "Virgen 18K",
    subtitle: "Dije devocional 18K",
    metal: "gold",
  },
  medal: {
    name: "Medalla oro 18K",
    short: "Medalla 18K",
    subtitle: "Dije circular 18K",
    metal: "gold",
  },
  "silver-cross": {
    name: "Cruz central plata 925",
    short: "Cruz 925",
    subtitle: "Dije certificado 925",
    metal: "silver",
  },
  "silver-heart": {
    name: "Corazón central plata 925",
    short: "Corazón 925",
    subtitle: "Dije certificado 925",
    metal: "silver",
  },
  "silver-virgin": {
    name: "Virgen plata 925",
    short: "Virgen 925",
    subtitle: "Dije devocional 925",
    metal: "silver",
  },
  "silver-medal": {
    name: "Medalla plata 925",
    short: "Medalla 925",
    subtitle: "Dije circular 925",
    metal: "silver",
  },
};

export const PIECE_ORDER: PieceType[] = Object.keys(PIECE_INFO) as PieceType[];

export const PIECE_LIBRARY: Record<string, PieceType[]> = {
  "Oro 18K": ["gold-sm", "gold-md", "gold-lg"],
  "Plata 925": ["silver-sm", "silver-md", "silver-lg"],
  "Dijes Oro": ["cross", "heart", "virgin", "medal"],
  "Dijes Plata": ["silver-cross", "silver-heart", "silver-virgin", "silver-medal"],
  Acrílicos: ["acrylic-black", "acrylic-red", "acrylic-white", "acrylic-green"],
  Separadores: ["separator", "silver-separator"],
};

export const GOLD_TO_SILVER_MAP: Partial<Record<PieceType, PieceType>> = {
  "gold-sm": "silver-sm",
  "gold-md": "silver-md",
  "gold-lg": "silver-lg",
  separator: "silver-separator",
  cross: "silver-cross",
  heart: "silver-heart",
  virgin: "silver-virgin",
  medal: "silver-medal",
};

export const SILVER_TO_GOLD_MAP: Partial<Record<PieceType, PieceType>> = {
  "silver-sm": "gold-sm",
  "silver-md": "gold-md",
  "silver-lg": "gold-lg",
  "silver-separator": "separator",
  "silver-cross": "cross",
  "silver-heart": "heart",
  "silver-virgin": "virgin",
  "silver-medal": "medal",
};

export const CENTER_CHARM_TYPES: PieceType[] = [
  "cross",
  "heart",
  "virgin",
  "medal",
  "silver-cross",
  "silver-heart",
  "silver-virgin",
  "silver-medal",
];

export function detectDesignMetal(pieces: Piece[]): "gold" | "silver" | "both" {
  let hasGold = false;
  let hasSilver = false;
  for (const piece of pieces) {
    const m = PIECE_INFO[piece.type].metal;
    if (m === "gold") hasGold = true;
    if (m === "silver") hasSilver = true;
  }
  if (hasGold && hasSilver) return "both";
  if (hasSilver) return "silver";
  return "gold";
}

export function getDesignMetalLabel(pieces: Piece[]): string {
  const mode = detectDesignMetal(pieces);
  if (mode === "both") return "Oro 18K y Plata Ley 925 certificados";
  if (mode === "silver") return "Plata Ley 925 certificada";
  return "Oro 18K certificado";
}

export const CORD_COLORS: CordColor[] = [
  { name: "Negro", hex: "#181a1b" },
  { name: "Rojo", hex: "#912f35" },
  { name: "Blanco", hex: "#e9e5dc" },
  { name: "Azul", hex: "#263b5d" },
  { name: "Verde", hex: "#405747" },
  { name: "Vino", hex: "#572b37" },
  { name: "Beige", hex: "#baa98e" },
];

export const WRIST_SIZES: string[] = [
  "Ajustable (estándar)",
  "15 cm · Muy delgada",
  "16 cm · Pequeña",
  "17 cm · Mediana",
  "18 cm · Estándar",
  "19 cm · Amplia",
  "20 cm · Grande",
];

export const HERO_PREVIEW_PIECES: Piece[] = (
  [
    "gold-sm",
    "acrylic-black",
    "gold-md",
    "heart",
    "gold-md",
    "acrylic-black",
    "gold-sm",
  ] as PieceType[]
).map((type, i) => ({ id: `hero-${i}`, type }));

export const STARTER_PIECES: Piece[] = HERO_PREVIEW_PIECES.map((p, i) => ({
  id: `starter-${i}`,
  type: p.type,
}));

export const BASE_DESIGNS: BaseDesign[] = [
  {
    name: "Eclipse 18K",
    metalLabel: "Oro 18K certificado",
    description: "Contraste sobrio en cordón negro con cruz central y balines en oro 18K.",
    color: "#181a1b",
    types: [
      "gold-sm",
      "acrylic-black",
      "gold-md",
      "cross",
      "gold-md",
      "acrylic-black",
      "gold-sm",
    ],
  },
  {
    name: "Luna 925",
    metalLabel: "Plata Ley 925 certificada",
    description: "Composición limpia en cordón negro con medalla y balines en plata ley 925.",
    color: "#181a1b",
    types: [
      "silver-sm",
      "acrylic-black",
      "silver-md",
      "silver-medal",
      "silver-md",
      "acrylic-black",
      "silver-sm",
    ],
  },
  {
    name: "Dualidad 18K & 925",
    metalLabel: "Oro 18K + Plata 925",
    description: "Fusión moderna de oro 18K y plata ley 925 sobre cordón azul marino.",
    color: "#263b5d",
    types: [
      "silver-sm",
      "gold-md",
      "silver-separator",
      "cross",
      "silver-separator",
      "gold-md",
      "silver-sm",
    ],
  },
  {
    name: "Vínculo Rojo",
    metalLabel: "Oro 18K certificado",
    description: "Hilo rojo de protección con corazón central y separadores en oro 18K.",
    color: "#912f35",
    types: [
      "gold-sm",
      "gold-sm",
      "separator",
      "heart",
      "separator",
      "gold-sm",
      "gold-sm",
    ],
  },
  {
    name: "Brisa Plata 925",
    metalLabel: "Plata Ley 925 certificada",
    description: "Tonalidad azul profundo con cruz central y balines graduados en plata 925.",
    color: "#263b5d",
    types: [
      "silver-sm",
      "silver-md",
      "silver-separator",
      "silver-cross",
      "silver-separator",
      "silver-md",
      "silver-sm",
    ],
  },
  {
    name: "Serena",
    metalLabel: "Oro 18K certificado",
    description: "Verde oliva armónico con dije de Virgen y acentos en oro 18K.",
    color: "#405747",
    types: [
      "acrylic-green",
      "gold-sm",
      "acrylic-green",
      "virgin",
      "acrylic-green",
      "gold-sm",
      "acrylic-green",
    ],
  },
  {
    name: "Alba Plata",
    metalLabel: "Plata Ley 925 certificada",
    description: "Blanco marfil luminoso con corazón central y balines en plata ley 925.",
    color: "#e9e5dc",
    types: [
      "acrylic-white",
      "silver-md",
      "silver-separator",
      "silver-heart",
      "silver-separator",
      "silver-md",
      "acrylic-white",
    ],
  },
  {
    name: "Fuego 18K",
    metalLabel: "Oro 18K certificado",
    description: "Cordón vino intenso combinado con balines grandes de oro 18K.",
    color: "#572b37",
    types: [
      "acrylic-red",
      "gold-sm",
      "gold-lg",
      "heart",
      "gold-lg",
      "gold-sm",
      "acrylic-red",
    ],
  },
];
