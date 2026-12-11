export const STORAGE_KEYS = {
  favorites: "aureo-favorites-v1",
  orderBag: "aureo-order-bag-v1",
  customDesign: "aureo-design",
  customerDraft: "aureo-customer-draft-v1",
} as const;

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
