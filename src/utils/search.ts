import type { Product } from "../types";

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function formatPriceCOP(amount: number): string {
  return `$${amount.toLocaleString("es-CO")} COP`;
}

export function matchesProduct(
  product: Pick<
    Product,
    | "brand"
    | "metal"
    | "name"
    | "material"
    | "category"
    | "subcategory"
    | "color"
    | "ref"
    | "description"
    | "variants"
  >,
  query: string,
): boolean {
  const clean = normalizeText(query.trim());
  if (!clean) return true;
  const variantText = product.variants?.map((v) => v.label).join(" ") ?? "";
  const haystack = normalizeText(
    `${product.brand ?? ""} ${product.metal ?? ""} ${product.name} ${product.material} ${product.category} ${product.subcategory} ${product.color} ${product.ref} ${product.description} ${variantText}`,
  );
  return haystack.includes(clean);
}
