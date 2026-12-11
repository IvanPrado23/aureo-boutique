export type Page =
  | "home"
  | "catalog"
  | "watches"
  | "bracelets"
  | "accessories"
  | "product"
  | "designer"
  | "designs"
  | "favorites"
  | "about"
  | "faq"
  | "contact";

export type CatalogMode = "all" | "watches" | "bracelets" | "accessories";

export type ProductCategory = "Reloj" | "Manilla" | "Accesorio";

export type PreciousMetal = "Oro 18K" | "Plata 925" | "Oro 18K y Plata 925";

export type PieceType =
  | "gold-sm"
  | "gold-md"
  | "gold-lg"
  | "silver-sm"
  | "silver-md"
  | "silver-lg"
  | "acrylic-black"
  | "acrylic-red"
  | "acrylic-white"
  | "acrylic-green"
  | "separator"
  | "silver-separator"
  | "cross"
  | "heart"
  | "virgin"
  | "medal"
  | "silver-cross"
  | "silver-heart"
  | "silver-virgin"
  | "silver-medal";

export interface Piece {
  id: string;
  type: PieceType;
}

export interface PieceMeta {
  name: string;
  short: string;
  subtitle: string;
  metal?: "gold" | "silver";
}

export interface CordColor {
  name: string;
  hex: string;
}

export interface BaseDesign {
  name: string;
  description: string;
  metalLabel: string;
  color: string;
  types: PieceType[];
}

export interface ProductVariant {
  label: string;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: number;
  brand?: string;
  metal?: PreciousMetal;
  name: string;
  category: ProductCategory;
  subcategory: string;
  material: string;
  color: string;
  priceAmount: number | null;
  priceLabel: string;
  image: string;
  gallery: string[];
  variants?: ProductVariant[];
  specs?: ProductSpec[];
  description: string;
  careNote: string;
  options?: string[];
  optionLabel?: string;
  tag?: string;
  ref: string;
  featured?: boolean;
}

export interface CustomBraceletOrderData {
  code: string;
  name: string;
  metalSummary: string;
  cordName: string;
  cordHex: string;
  wristSize: string;
  pieces: Piece[];
  sequence: string;
  componentSummary: string[];
  notes: string;
}

export type OrderItem =
  | {
      kind: "product";
      itemId: string;
      productId: number;
      ref: string;
      name: string;
      category: ProductCategory;
      material: string;
      image: string;
      priceAmount: number | null;
      priceLabel: string;
      option?: string;
      quantity: number;
    }
  | {
      kind: "custom-bracelet";
      itemId: string;
      quantity: number;
      design: CustomBraceletOrderData;
    };

export type DeliveryMethod =
  | "Envío nacional"
  | "Domicilio en ciudad"
  | "Coordinar entrega con asesor";

export interface CustomerOrderInfo {
  customerName: string;
  city: string;
  deliveryMethod: DeliveryMethod;
  notes: string;
}

export type SocialPlatform = "instagram" | "facebook" | "tiktok";

export interface SocialProfile {
  id: SocialPlatform;
  name: string;
  handle: string;
  url: string;
  tagline: string;
  description: string;
  cta: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export type SizeGuideTab = "bracelets" | "chains" | "watches";
