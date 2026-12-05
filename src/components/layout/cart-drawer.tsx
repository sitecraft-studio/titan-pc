"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { useCart, useCartStore } from "@/store/cart";
import { useUIStore } from "@/store/ui";
import { useMounted } from "@/hooks/use-mounted";

export function CartDrawer() {
  const { cartOpen, closeCart } = useUIStore();
  const mounted = useMounted();
  const { lines, count, subtotal, total, discount, delivery, isFreeShipping, freeShippingLeft } =
    useCart();
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const progress = mounted
    ? Math.min((subtotal / siteConfig.freeShippingThreshold) * 100, 100)
    : 0;

  return (
    <Sheet open={cartOpen} onOpenChange={(open) => (open ? null : closeCart())}>
      <SheetContent side="right" className="gap-0 p-0">
        <SheetHeader className="border-b border-white/[0.08]">
          <SheetTitle className="flex items-center gap-2.5">
            <ShoppingBag className="size-5 text-accent" />
            Корзина
            {mounted && count > 0 && (
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent">
                {count}
              </span>
            )}
          </SheetTitle>
          <SheetDescription>
            {mounted && count > 0
              ? "Проверьте состав заказа перед оформлением"
              : "Пока здесь пусто — самое время это исправить"}
          </SheetDescription>
        </SheetHeader>

        {mounted && lines.length > 0 ? (
          <>
            <div className="border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-muted">
                  <Truck className="size-3.5 text-accent" />
                  {isFreeShipping ? (
                    <span className="font-medium text-success">Доставка бесплатно</span>
                  ) : (
                    <>
                      До бесплатной доставки{" "}
                      <span className="font-semibold text-white">
                        {formatPrice(freeShippingLeft)}
                      </span>
                    </>
                  )}
                </span>
                <span className="font-semibold text-white">{Math.round(progress)}%</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="flex flex-col gap-4">
                {lines.map((line) => (
                  <div
                    key={line.productId}
                    className="group flex gap-3.5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3"
                  >
                    <Link
                      href={`/product/${line.product.slug}`}
                      onClick={closeCart}
                      className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-white/[0.06] bg-surface-light"
                    >
                      <Image
                        src={line.product.image}
                        alt={line.product.name}
                        fill
                        sizes="80px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${line.product.slug}`}
                          onClick={closeCart}
                          className="line-clamp-2 text-sm font-semibold leading-snug text-white transition-colors hover:text-accent"
                        >
                          {line.product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(line.productId)}
                          className="shrink-0 rounded-lg p-1.5 text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                          aria-label={`Удалить ${line.product.name}`}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                        <div className="flex h-8 items-center rounded-lg border border-white/10 bg-white/[0.03]">
                          <button
                            type="button"
                            onClick={() => setQuantity(line.productId, line.quantity - 1)}
                            className="grid size-8 place-items-center text-muted transition-colors hover:text-white"
                            aria-label="Уменьшить количество"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="min-w-6 text-center text-xs font-semibold text-white">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQuantity(line.productId, line.quantity + 1)}
                            className="grid size-8 place-items-center text-muted transition-colors hover:text-white"
                            aria-label="Увеличить количество"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold text-white">
                            {formatPrice(line.product.price * line.quantity)}
                          </div>
                          {line.quantity > 1 && (
                            <div className="text-[0.65rem] text-muted">
                              {formatPrice(line.product.price)} / шт.
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <SheetFooter className="border-t border-white/[0.08] bg-white/[0.02]">
              <div className="flex flex-col gap-2 text-sm">
                <div className="flex items-center justify-between text-muted">
                  <span>Товары</span>
                  <span className="font-medium text-white">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between text-success">
                    <span>Скидка по промокоду</span>
                    <span className="font-medium">−{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-muted">
                  <span>Доставка</span>
                  <span className="font-medium text-white">
                    {delivery === 0 ? "Бесплатно" : formatPrice(delivery)}
                  </span>
                </div>
                <div className="mt-1 flex items-baseline justify-between border-t border-white/[0.08] pt-3">
                  <span className="text-base font-semibold text-white">Итого</span>
                  <span className="font-display text-xl font-bold text-white">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <Button asChild size="lg" className="w-full">
                <Link href="/checkout" onClick={closeCart}>
                  Перейти к оформлению
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="w-full text-muted hover:text-white"
              >
                <Link href="/cart" onClick={closeCart}>
                  Открыть корзину
                </Link>
              </Button>
            </SheetFooter>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="relative grid size-20 place-items-center rounded-3xl border border-white/[0.08] bg-white/[0.03]">
              <span className="absolute inset-0 rounded-3xl bg-accent/10 blur-2xl" />
              <ShoppingBag className="relative size-8 text-muted" strokeWidth={1.5} />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-white">Корзина пуста</p>
              <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-muted">
                Загляните в каталог или соберите свой ПК в конфигураторе.
              </p>
            </div>
            <div className="mt-2 flex w-full max-w-[260px] flex-col gap-2">
              <Button asChild onClick={closeCart}>
                <Link href="/catalog">
                  Перейти в каталог
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" onClick={closeCart}>
                <Link href="/builder">Собрать ПК</Link>
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
