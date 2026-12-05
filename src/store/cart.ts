"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { getProductById } from "@/data/products";
import { siteConfig } from "@/lib/site";

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface Promo {
  code: string;
  label: string;
  percent: number;
  freeShipping?: boolean;
}

export const promoCodes: Record<string, Promo> = {
  PLAYZONE10: {
    code: "PLAYZONE10",
    label: "Скидка 10% на заказ",
    percent: 10,
  },
  SPB5: {
    code: "SPB5",
    label: "Скидка 5% для Санкт-Петербурга",
    percent: 5,
  },
  FREESHIP: {
    code: "FREESHIP",
    label: "Бесплатная доставка",
    percent: 0,
    freeShipping: true,
  },
};

interface CartState {
  items: CartLine[];
  promo: Promo | null;
  addItem: (productId: string, quantity?: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
  applyPromo: (code: string) => { ok: boolean; message: string };
  removePromo: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      promo: null,
      addItem: (productId, quantity = 1) => {
        if (!getProductById(productId)) return;
        set((state) => {
          const existing = state.items.find((item) => item.productId === productId);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === productId
                  ? { ...item, quantity: Math.min(item.quantity + quantity, 99) }
                  : item,
              ),
            };
          }
          return { items: [...state.items, { productId, quantity }] };
        });
      },
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.productId !== productId)
              : state.items.map((item) =>
                  item.productId === productId
                    ? { ...item, quantity: Math.min(quantity, 99) }
                    : item,
                ),
        })),
      clear: () => set({ items: [], promo: null }),
      applyPromo: (rawCode) => {
        const code = rawCode.trim().toUpperCase();
        const promo = promoCodes[code];

        if (!promo) {
          return { ok: false, message: "Промокод не найден. Проверьте написание." };
        }

        set({ promo });
        return { ok: true, message: promo.label };
      },
      removePromo: () => set({ promo: null }),
    }),
    {
      name: "playzone-cart",
      storage: createJSONStorage(() => localStorage),
      version: 1,
      partialize: (state) => ({ items: state.items, promo: state.promo }),
    },
  ),
);

export function getCartDetails(items: CartLine[], promo: Promo | null) {
  const lines = items
    .map((item) => {
      const product = getProductById(item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((line): line is CartLine & { product: NonNullable<ReturnType<typeof getProductById>> } =>
      Boolean(line),
    );

  const subtotal = lines.reduce(
    (sum, line) => sum + line.product.price * line.quantity,
    0,
  );
  const discount = promo ? Math.round((subtotal * promo.percent) / 100) : 0;
  const afterDiscount = subtotal - discount;
  const isFreeShipping =
    promo?.freeShipping ||
    afterDiscount >= siteConfig.freeShippingThreshold ||
    subtotal === 0;
  const delivery = isFreeShipping ? 0 : siteConfig.deliveryPrice;
  const total = afterDiscount + delivery;
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  return {
    lines,
    subtotal,
    discount,
    delivery,
    total,
    count,
    isFreeShipping,
    freeShippingLeft: Math.max(siteConfig.freeShippingThreshold - afterDiscount, 0),
  };
}

export function useCart() {
  const items = useCartStore((state) => state.items);
  const promo = useCartStore((state) => state.promo);
  return getCartDetails(items, promo);
}

export function useCartCount() {
  return useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  );
}
