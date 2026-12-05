"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  CreditCard,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Price } from "@/components/shared/price";
import { siteConfig } from "@/lib/site";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/product-types";
import { useCartStore } from "@/store/cart";
import { useUIStore } from "@/store/ui";

interface ProductPurchasePanelProps {
  product: Product;
}

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUIStore((state) => state.openCart);

  const monthly = Math.round(product.price / siteConfig.maxInstallmentMonths);

  const addToCart = () => {
    addItem(product.id, quantity);
    setAdded(true);
    toast.success("Добавлено в корзину", {
      description: `${product.name} × ${quantity}`,
      action: { label: "Открыть", onClick: openCart },
    });
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="rounded-3xl border border-white/[0.08] bg-surface/60 p-5 backdrop-blur-xl sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <Price price={product.price} oldPrice={product.oldPrice} size="lg" />
        <span className="flex items-center gap-1.5 rounded-full border border-success/25 bg-success/10 px-2.5 py-1 text-2xs font-semibold text-success">
          <span className="size-1.5 rounded-full bg-success" />
          {product.inStock ? "В наличии" : "Под заказ"}
        </span>
      </div>

      <div className="mt-2 flex items-center gap-2 text-xs text-muted">
        <CreditCard className="size-3.5 text-accent" />
        В рассрочку 0% —{" "}
        <span className="font-semibold text-white">{formatPrice(monthly)}</span>/мес ×{" "}
        {siteConfig.maxInstallmentMonths}
      </div>

      <div className="mt-5 flex items-center gap-3">
        <div className="flex h-12 items-center rounded-xl border border-white/10 bg-white/[0.03]">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="grid size-11 place-items-center text-muted transition-colors hover:text-white disabled:opacity-40"
            disabled={quantity <= 1}
            aria-label="Уменьшить количество"
          >
            <Minus className="size-4" />
          </button>
          <span className="min-w-8 text-center text-sm font-semibold text-white">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.min(99, value + 1))}
            className="grid size-11 place-items-center text-muted transition-colors hover:text-white"
            aria-label="Увеличить количество"
          >
            <Plus className="size-4" />
          </button>
        </div>

        <Button size="lg" className="flex-1" onClick={addToCart}>
          {added ? (
            <>
              <Check className="size-4" strokeWidth={3} />
              Добавлено
            </>
          ) : (
            <>
              <ShoppingBag className="size-4" />
              В корзину
            </>
          )}
        </Button>
      </div>

      <Button asChild variant="secondary" size="lg" className="mt-3 w-full">
        <Link href="/#contacts">Задать вопрос инженеру</Link>
      </Button>

      <div className="mt-5 grid gap-2.5 border-t border-white/[0.07] pt-5 text-xs">
        <div className="flex items-start gap-2.5 text-white/75">
          <Truck className="mt-0.5 size-4 shrink-0 text-accent" />
          <span>
            Доставка по СПб — в день заказа, по России — от 2 дней. Бесплатно от{" "}
            {formatPrice(siteConfig.freeShippingThreshold)}.
          </span>
        </div>
        <div className="flex items-start gap-2.5 text-white/75">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" />
          <span>
            Официальная гарантия {siteConfig.warrantyYears} года и собственный сервисный
            центр.
          </span>
        </div>
        <div className="flex items-start gap-2.5 text-white/75">
          <CreditCard className="mt-0.5 size-4 shrink-0 text-accent" />
          <span>
            Оплата картой, СБП, наличными при получении или в рассрочку до{" "}
            {siteConfig.maxInstallmentMonths} месяцев.
          </span>
        </div>
      </div>
    </div>
  );
}
