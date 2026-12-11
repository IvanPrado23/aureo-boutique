import type { BaseDesign, CordColor, Piece, PieceMeta, PieceType } from "../types";

export const PIECE_INFO: Record<PieceType, PieceMeta> = {
  "gold-sm": { name: "Balín oro pequeño", short: "Oro P", subtitle: "Oro real 18K · 3 mm" },
  "gold-md": { name: "Balín oro mediano", short: "Oro M", subtitle: "Oro real 18K · 4 mm" },
  "gold-lg": { name: "Balín oro grande", short: "Oro G", subtitle: "Oro real 18K · 5 mm" },
  "acrylic-black": { name: "Acrílico negro", short: "Negro", subtitle: "Cuenta satinada" },
  "acrylic-red": { name: "Acrílico rojo", short: "Rojo", subtitle: "Cuenta pulida" },
  "acrylic-white": { name: "Acrílico blanco", short: "Blanco", subtitle: "Cuenta marfil" },
  "acrylic-green": { name: "Acrílico verde", short: "Verde", subtitle: "Cuenta oliva" },
  separator: { name: "Separador dorado", short: "Sep.", subtitle: "Detalle metálico" },
  cross: { name: "Cruz central", short: "Cruz", subtitle: "Dije protagónico 18K" },
  heart: { name: "Corazón central", short: "Corazón", subtitle: "Dije protagónico 18K" },
  virgin: { name: "Virgen", short: "Virgen", subtitle: "Dije devocional 18K" },
  medal: { name: "Medalla", short: "Medalla", subtitle: "Dije circular 18K" },
};

export const PIECE_ORDER: PieceType[] = Object.keys(PIECE_INFO) as PieceType[];

export const PIECE_LIBRARY: Record<string, PieceType[]> = {
  "Balines de oro": ["gold-sm", "gold-md", "gold-lg"],
  Acrílicos: ["acrylic-black", "acrylic-red", "acrylic-white", "acrylic-green"],
  "Dijes y figuras": ["cross", "heart", "virgin", "medal"],
  Separadores: ["separator"],
};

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
    name: "Eclipse",
    description: "Contraste sobrio en cordón negro con cruz central y balines 18K.",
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
    name: "Vínculo",
    description: "Hilo rojo de protección con corazón central y separadores dorados.",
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
    name: "Serena",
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
    name: "Alba",
    description: "Estética luminosa en blanco marfil con medalla central dorada.",
    color: "#e9e5dc",
    types: [
      "acrylic-white",
      "gold-md",
      "separator",
      "medal",
      "separator",
      "gold-md",
      "acrylic-white",
    ],
  },
  {
    name: "Fuego",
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
  {
    name: "Norte",
    description: "Azul profundo de carácter limpio con cruz central y acrílico negro.",
    color: "#263b5d",
    types: [
      "gold-sm",
      "acrylic-black",
      "separator",
      "cross",
      "separator",
      "acrylic-black",
      "gold-sm",
    ],
  },
];
