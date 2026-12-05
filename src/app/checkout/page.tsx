import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Оформление заказа",
  description:
    "Оформите заказ в PLAYZONE SPb: доставка по Санкт-Петербургу и России, оплата картой, наличными или в рассрочку 0%.",
  alternates: {
    canonical: absoluteUrl("/checkout"),
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: `Оформление заказа — ${siteConfig.legalName}`,
    description: "Доставка, оплата и подтверждение заказа.",
    url: absoluteUrl("/checkout"),
  },
};

export default function CheckoutPage() {
  return (
    <div className="relative overflow-hidden pb-20 pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-hero-glow opacity-50" />
      <div className="pointer-events-none absolute -right-40 top-24 size-96 rounded-full bg-accent/10 blur-[140px]" />

      <div className="container relative">
        <Breadcrumbs
          items={[{ label: "Корзина", href: "/cart" }, { label: "Оформление" }]}
        />
        <div className="mt-6 max-w-2xl">
          <div className="label-eyebrow">Последний шаг</div>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Оформление заказа
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Заполните контактные данные и выберите способ получения. Мы проверим
            наличие, соберём и протестируем заказ перед отправкой.
          </p>
        </div>

        <div className="mt-8">
          <CheckoutForm />
        </div>
      </div>
    </div>
  );
}
