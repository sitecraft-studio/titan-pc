"use client";

import { Check, CreditCard, PackageCheck, ShieldCheck, Truck, Wrench } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { siteConfig } from "@/lib/site";
import type { Product } from "@/lib/product-types";

interface ProductTabsProps {
  product: Product;
}

export function ProductTabs({ product }: ProductTabsProps) {
  return (
    <Tabs defaultValue="specs">
      <TabsList className="h-auto w-full flex-wrap justify-start gap-1 p-1.5 sm:w-auto">
        <TabsTrigger value="specs">Характеристики</TabsTrigger>
        <TabsTrigger value="description">Описание</TabsTrigger>
        <TabsTrigger value="delivery">Доставка и гарантия</TabsTrigger>
      </TabsList>

      <TabsContent value="specs">
        <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
          <div className="grid sm:grid-cols-2">
            {product.specs.map((spec, index) => (
              <div
                key={`${spec.label}-${index}`}
                className="flex items-start justify-between gap-4 border-b border-white/[0.06] px-4 py-3.5 text-sm last:border-b-0 sm:px-5 sm:odd:border-r"
              >
                <span className="text-muted">{spec.label}</span>
                <span className="max-w-[60%] text-right font-medium text-white">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </TabsContent>

      <TabsContent value="description">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl border border-white/[0.08] bg-surface/50 p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-white">
              О товаре
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{product.description}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Каждый экземпляр проверяется перед отправкой: стресс-тест, контроль
              температур и шума, обновление BIOS и драйверов. Если нужно — установим
              Windows и настроим профили.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-surface/50 p-5 sm:p-6">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-white">
              <Wrench className="size-4 text-accent" />
              Что важно знать
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {product.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm text-white/80">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="delivery">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Truck,
              title: "Доставка",
              text: `По СПб — в день заказа. По России — от 2 дней. Бесплатно от ${siteConfig.freeShippingThreshold.toLocaleString("ru-RU")} ₽.`,
            },
            {
              icon: PackageCheck,
              title: "Самовывоз",
              text: `${siteConfig.address}. Ежедневно ${siteConfig.workingHours.replace("Ежедневно ", "")}.`,
            },
            {
              icon: ShieldCheck,
              title: "Гарантия",
              text: `${siteConfig.warrantyYears} года на товар и сборку. Свой сервисный центр и подменные комплектующие.`,
            },
            {
              icon: CreditCard,
              title: "Оплата",
              text: "Картой, СБП, наличными при получении. Рассрочка 0% до 24 месяцев.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/[0.08] bg-surface/50 p-5"
            >
              <span className="grid size-10 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                <item.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}
