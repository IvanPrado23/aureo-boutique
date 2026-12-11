import { useMemo } from "react";
import type { CustomBraceletOrderData, OrderItem, Product } from "../types";
import { STORAGE_KEYS } from "../utils/storage";
import { usePersistentState } from "./usePersistentState";

export function useOrderBag() {
  const [items, setItems] = usePersistentState<OrderItem[]>(STORAGE_KEYS.orderBag, []);

  const addProduct = (
    product: Product,
    option?: string,
    quantity = 1,
    imageOverride?: string,
  ) => {
    const chosenOption = option ?? product.options?.[0];
    const itemId = `prod-${product.id}-${chosenOption ?? "default"}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.itemId === itemId);
      if (existing) {
        return prev.map((item) =>
          item.itemId === itemId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      const next: OrderItem = {
        kind: "product",
        itemId,
        productId: product.id,
        ref: product.ref,
        name: product.name,
        category: product.category,
        material: product.material,
        image: imageOverride ?? product.image,
        priceAmount: product.priceAmount,
        priceLabel: product.priceLabel,
        option: chosenOption,
        quantity,
      };
      return [...prev, next];
    });
  };

  const addCustomBracelet = (design: CustomBraceletOrderData) => {
    const itemId = `custom-${design.code}-${design.cordName}-${design.wristSize}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.itemId === itemId);
      if (existing) {
        return prev.map((item) =>
          item.itemId === itemId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      const next: OrderItem = {
        kind: "custom-bracelet",
        itemId,
        quantity: 1,
        design,
      };
      return [...prev, next];
    });
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.itemId === itemId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.itemId !== itemId));
  };

  const clearBag = () => {
    setItems([]);
  };

  const stats = useMemo(() => {
    let totalUnits = 0;
    let knownSubtotal = 0;
    let hasQuotedItems = false;

    for (const item of items) {
      totalUnits += item.quantity;
      if (item.kind === "product" && item.priceAmount !== null) {
        knownSubtotal += item.priceAmount * item.quantity;
      } else {
        hasQuotedItems = true;
      }
    }

    return { totalUnits, knownSubtotal, hasQuotedItems };
  }, [items]);

  return {
    items,
    addProduct,
    addCustomBracelet,
    updateQuantity,
    removeItem,
    clearBag,
    ...stats,
  };
}
