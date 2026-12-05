import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CartContent } from "@/components/cart/cart-content";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Корзина",
  description:
    "Ваша корзина в PLAYZONE SPb. Проверьте состав заказа, примените промокод и оформите доставку по Санкт-Петербургу и России.",
  alternates: {
    canonical: absoluteUrl("/cart"),
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: `Корзина — ${siteConfig.legalName}`,
    description: "Проверьте состав заказа и оформите доставку.",
    url: absoluteUrl("/cart"),
  },
};

export default function CartPage() {
  return (
    <div className="relative overflow-hidden pb-20 pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-hero-glow opacity-50" />
      <div className="pointer-events-none absolute -left-40 top-20 size-96 rounded-full bg-primary/10 blur-[140px]" />

      <div className="container relative">
        <Breadcrumbs items={[{ label: "Корзина" }]} />
        <div className="mt-6 max-w-2xl">
          <div className="label-eyebrow">Оформление заказа</div>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Корзина
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Проверьте состав заказа и количество. Промокод можно применить здесь или
            уже на этапе оформления.
          </p>
        </div>

        <div className="mt-8">
          <CartContent />
        </div>
      </div>
    </div>
  );
}
