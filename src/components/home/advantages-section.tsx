import Link from "next/link";
import {
  ArrowUpRight,
  CreditCard,
  ShieldCheck,
  Star,
  Truck,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { advantages, siteConfig } from "@/lib/site";
import { formatNumber } from "@/lib/utils";

const iconMap = {
  wrench: Wrench,
  truck: Truck,
  shield: ShieldCheck,
  "credit-card": CreditCard,
} as const;

const bigStats = [
  { value: "12 400+", label: "собранных ПК" },
  { value: "4.9 / 5", label: "средняя оценка" },
  { value: "98%", label: "рекомендуют друзьям" },
];

export function AdvantagesSection() {
  return (
    <section className="section relative" id="about">
      <div className="pointer-events-none absolute left-0 top-1/3 h-px w-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <div className="label-eyebrow">
                <span className="h-px w-8 bg-accent/70" />
                Почему PLAYZONE
              </div>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-[2.9rem]">
                Магазин, в котором
                <br />
                <span className="text-gradient-blue">реально шарят</span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                Мы не перепродаём коробки. Собираем, тестируем и обслуживаем
                компьютеры сами — поэтому отвечаем за каждый винтик.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/[0.07] py-6">
                {bigStats.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-xl font-bold text-white sm:text-2xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[0.65rem] uppercase leading-tight tracking-[0.12em] text-muted">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/#reviews"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-accent"
                >
                  <span className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="size-3.5 fill-accent text-accent" />
                    ))}
                  </span>
                  {formatNumber(1200)}+ отзывов
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <span className="text-xs text-muted">·</span>
                <span className="text-xs text-muted">
                  Шоурум: {siteConfig.address}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {advantages.map((advantage, index) => {
              const Icon = iconMap[advantage.icon];
              return (
                <Reveal key={advantage.title} delay={0.06 + index * 0.07}>
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/60 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-accent/25 hover:bg-surface-light/70 sm:p-6">
                    <span className="absolute -right-10 -top-10 size-32 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/10" />
                    <div className="flex items-start justify-between gap-3">
                      <span className="grid size-11 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent transition-all duration-500 group-hover:border-accent/30 group-hover:bg-accent/10">
                        <Icon className="size-5" strokeWidth={1.7} />
                      </span>
                      <div className="text-right">
                        <div className="font-display text-xl font-bold text-white">
                          {advantage.metric}
                        </div>
                        <div className="text-[0.6rem] uppercase tracking-[0.14em] text-muted">
                          {advantage.metricLabel}
                        </div>
                      </div>
                    </div>
                    <h3 className="mt-5 font-display text-base font-bold text-white">
                      {advantage.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {advantage.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}

            <Reveal className="sm:col-span-2" delay={0.35}>
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-r from-primary/15 via-accent/[0.07] to-transparent p-5 sm:p-6">
                <div className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-accent/20 blur-3xl" />
                <div className="relative flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-accent">
                      Сервисный центр в СПб
                    </div>
                    <p className="mt-1.5 font-display text-base font-bold text-white">
                      Диагностика и ремонт без очередей
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Подменные комплектующие на время ремонта — бесплатно.
                    </p>
                  </div>
                  <Link
                    href="/#contacts"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#0A0A0F] transition-transform duration-300 hover:translate-x-1"
                  >
                    Записаться
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
