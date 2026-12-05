"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  CreditCard,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductGrid } from "@/components/product/product-grid";
import { getHitProducts } from "@/data/products";
import { siteConfig } from "@/lib/site";
import { formatPrice, pluralize } from "@/lib/utils";
import { useCart, useCartStore, promoCodes } from "@/store/cart";
import { useMounted } from "@/hooks/use-mounted";

const hits = getHitProducts().slice(0, 4);
const promoHints = Object.values(promoCodes);

export function CartContent() {
  const mounted = useMounted();
  const { lines, count, subtotal, discount, delivery, total, isFreeShipping, freeShippingLeft } =
    useCart();
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clear = useCartStore((state) => state.clear);
  const promo = useCartStore((state) => state.promo);
  const applyPromo = useCartStore((state) => state.applyPromo);
  const removePromo = useCartStore((state) => state.removePromo);
  const [promoInput, setPromoInput] = useState("");

  if (!mounted) {
    return (
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-3">
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-2xl border border-white/[0.06] bg-surface/60"
            />
          ))}
        </div>
        <div className="h-80 animate-pulse rounded-2xl border border-white/[0.06] bg-surface/60" />
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-surface/40 px-6 py-20 text-center">
        <span className="relative grid size-20 place-items-center rounded-3xl border border-white/[0.08] bg-white/[0.03]">
          <span className="absolute inset-0 rounded-3xl bg-accent/10 blur-2xl" />
          <ShoppingBag className="relative size-8 text-muted" strokeWidth={1.5} />
        </span>
        <h2 className="mt-5 font-display text-2xl font-bold text-white">
          Корзина пока пуста
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
          Добавьте готовый ПК, комплектующие или соберите свою конфигурацию в
          конфигураторе — мы проверим совместимость и посчитаем стоимость.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <Button asChild size="lg">
            <Link href="/catalog">
              Перейти в каталог
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/builder">Собрать ПК</Link>
          </Button>
        </div>
      </div>
    );
  }

  const progress = Math.min((subtotal / siteConfig.freeShippingThreshold) * 100, 100);

  return (
    <div className="flex flex-col gap-14">
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_370px]">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm text-muted">
              {count} {pluralize(count, "товар", "товара", "товаров")} в заказе
            </p>
            <button
              type="button"
              onClick={clear}
              className="text-xs text-muted transition-colors hover:text-danger"
            >
              Очистить корзину
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {lines.map((line) => (
              <article
                key={line.productId}
                className="group flex gap-3 rounded-2xl border border-white/[0.07] bg-surface/60 p-3 transition-colors hover:border-white/[0.12] sm:gap-4 sm:p-4"
              >
                <Link
                  href={`/product/${line.product.slug}`}
                  className="relative size-24 shrink-0 overflow-hidden rounded-xl border border-white/[0.06] bg-[#0C0C14] sm:size-28"
                >
                  <Image
                    src={line.product.image}
                    alt={line.product.name}
                    fill
                    sizes="112px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-2xs font-semibold uppercase tracking-[0.14em] text-muted">
                        {line.product.brand}
                      </div>
                      <Link
                        href={`/product/${line.product.slug}`}
                        className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-white transition-colors hover:text-accent sm:text-base"
                      >
                        {line.product.name}
                      </Link>
                      <p className="mt-1 hidden line-clamp-1 text-xs text-muted sm:block">
                        {line.product.shortDescription}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(line.productId)}
                      aria-label={`Удалить ${line.product.name}`}
                      className="shrink-0 rounded-lg p-2 text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>

                  <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                    <div className="flex h-9 items-center rounded-lg border border-white/10 bg-white/[0.03]">
                      <button
                        type="button"
                        onClick={() => setQuantity(line.productId, line.quantity - 1)}
                        className="grid size-9 place-items-center text-muted transition-colors hover:text-white"
                        aria-label="Уменьшить количество"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="min-w-7 text-center text-xs font-semibold text-white">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(line.productId, line.quantity + 1)}
                        className="grid size-9 place-items-center text-muted transition-colors hover:text-white"
                        aria-label="Увеличить количество"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <div className="text-base font-bold text-white sm:text-lg">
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
              </article>
            ))}
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-surface/50 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Tag className="size-4 text-accent" />
              Промокод
            </div>
            {promo ? (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-success/25 bg-success/10 px-3 py-2.5">
                <div className="flex items-center gap-2 text-xs text-success">
                  <Check className="size-3.5" strokeWidth={3} />
                  <span className="font-semibold">{promo.code}</span>
                  <span className="text-success/80">— {promo.label}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    removePromo();
                    setPromoInput("");
                  }}
                  className="rounded-lg p-1 text-success/80 transition-colors hover:bg-success/10 hover:text-success"
                  aria-label="Убрать промокод"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            ) : (
              <>
                <form
                  className="mt-3 flex gap-2"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const result = applyPromo(promoInput);
                    if (result.ok) {
                      toast.success("Промокод применён", { description: result.message });
                      setPromoInput("");
                    } else {
                      toast.error("Промокод не подошёл", { description: result.message });
                    }
                  }}
                >
                  <Input
                    value={promoInput}
                    onChange={(event) => setPromoInput(event.target.value)}
                    placeholder="Введите промокод"
                    className="h-10 text-xs uppercase"
                  />
                  <Button type="submit" variant="secondary" size="sm" className="h-10 shrink-0">
                    Применить
                  </Button>
                </form>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {promoHints.map((hint) => (
                    <button
                      key={hint.code}
                      type="button"
                      onClick={() => setPromoInput(hint.code)}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[0.65rem] font-medium text-muted transition-colors hover:border-accent/30 hover:text-accent"
                    >
                      {hint.code}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <Link href="/catalog" className="flex items-center gap-1.5 transition-colors hover:text-white">
              <ArrowRight className="size-3.5 rotate-180" />
              Продолжить покупки
            </Link>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-accent" />
              Гарантия {siteConfig.warrantyYears} года на всё
            </span>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24">
          <div className="rounded-3xl border border-white/[0.08] bg-surface/70 p-5 backdrop-blur-xl sm:p-6">
            <h2 className="font-display text-lg font-bold text-white">Ваш заказ</h2>

            <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <div className="flex items-center justify-between text-[0.7rem]">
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

            <div className="mt-5 flex flex-col gap-2.5 text-sm">
              <div className="flex items-center justify-between text-muted">
                <span>Товары ({count})</span>
                <span className="font-medium text-white">{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between text-success">
                  <span>Скидка</span>
                  <span className="font-medium">−{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-muted">
                <span>Доставка</span>
                <span className="font-medium text-white">
                  {delivery === 0 ? "Бесплатно" : formatPrice(delivery)}
                </span>
              </div>
              <div className="mt-1 flex items-baseline justify-between border-t border-white/[0.08] pt-4">
                <span className="text-base font-semibold text-white">Итого</span>
                <span className="font-display text-2xl font-bold text-white">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <Button asChild size="lg" className="mt-5 w-full">
              <Link href="/checkout">
                Оформить заказ
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <p className="mt-3 flex items-start gap-2 text-[0.7rem] leading-relaxed text-muted">
              <CreditCard className="mt-0.5 size-3.5 shrink-0 text-accent" />
              Или в рассрочку 0% — {formatPrice(Math.round(total / 24))}/мес на 24 месяца.
            </p>

            <div className="mt-5 grid gap-2 border-t border-white/[0.07] pt-4 text-[0.7rem] text-muted">
              <span className="flex items-center gap-2">
                <ShieldCheck className="size-3.5 text-accent" />
                Официальная гарантия и чек
              </span>
              <span className="flex items-center gap-2">
                <Truck className="size-3.5 text-accent" />
                Страховка доставки включена
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-3.5 text-accent" />
                Сборка и тестирование — в подарок
              </span>
            </div>
          </div>
        </aside>
      </div>

      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="label-eyebrow">Хиты продаж</div>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              Добавить к заказу
            </h2>
          </div>
          <Link
            href="/catalog"
            className="hidden text-sm font-semibold text-accent transition-colors hover:text-white sm:block"
          >
            Весь каталог
          </Link>
        </div>
        <div className="mt-5">
          <ProductGrid products={hits} priorityCount={0} />
        </div>
      </section>
    </div>
  );
}
