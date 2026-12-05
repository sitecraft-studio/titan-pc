import type { Metadata } from "next";
import { Check, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { BuilderClient } from "@/components/builder/builder-client";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Конфигуратор игрового ПК",
  description:
    "Соберите игровой компьютер онлайн: 8 шагов, автоматическая проверка совместимости, расчёт мощности БП и готовые пресеты под 1440p и 4K. Сборка и тесты — в подарок.",
  alternates: {
    canonical: absoluteUrl("/builder"),
  },
  openGraph: {
    title: `Конфигуратор ПК — ${siteConfig.legalName}`,
    description:
      "Выберите комплектующие с проверкой совместимости и добавьте сборку в корзину.",
    url: absoluteUrl("/builder"),
  },
};

export default function BuilderPage() {
  return (
    <div className="relative overflow-hidden pb-20 pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-hero-glow opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-grid-lines bg-grid opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute -left-40 top-24 size-[420px] rounded-full bg-primary/15 blur-[140px]" />

      <div className="container relative">
        <Breadcrumbs items={[{ label: "Конфигуратор" }]} />

        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="label-eyebrow">
              <Sparkles className="size-3" />
              Соберите свой TITAN
            </div>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Конфигуратор <span className="text-gradient-blue">ПК</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Восемь шагов, автоматическая проверка совместимости и расчёт мощности.
              Соберём, протестируем и привезём — сборка уже включена в стоимость.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { icon: ShieldCheck, label: "Проверка совместимости" },
              { icon: Zap, label: "Расчёт мощности" },
              { icon: Check, label: "Сборка в подарок" },
            ].map((item) => (
              <span
                key={item.label}
                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.7rem] font-medium text-white/75"
              >
                <item.icon className="size-3.5 text-accent" />
                {item.label}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <BuilderClient />
        </div>
      </div>
    </div>
  );
}
