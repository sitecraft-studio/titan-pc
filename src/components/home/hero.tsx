"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Gauge,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const stats = [
  { value: "3 года", label: "гарантия" },
  { value: "48 ч", label: "стресс-тест" },
  { value: "12 400+", label: "сборок" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 bg-grid-lines bg-grid opacity-[0.55] [mask-image:radial-gradient(ellipse_at_50%_0%,black_20%,transparent_72%)]" />
      <div className="pointer-events-none absolute -left-40 top-0 size-[520px] rounded-full bg-primary/20 blur-[140px]" />
      <div className="pointer-events-none absolute -right-20 top-24 size-[460px] rounded-full bg-accent/15 blur-[120px]" />

      <div className="container relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <motion.div
            variants={container}
            initial={reduceMotion ? undefined : "hidden"}
            animate={reduceMotion ? undefined : "show"}
          >
            <motion.div variants={item} className="label-eyebrow">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Собственная сборка · Санкт-Петербург
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 font-display text-[2.9rem] font-extrabold leading-[0.94] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.6rem] xl:text-[5.4rem]"
            >
              Собрано
              <br />
              <span className="text-gradient-blue">для побед</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-balance text-sm leading-relaxed text-muted sm:text-base"
            >
              Игровые компьютеры <span className="font-semibold text-white">TITAN</span> и
              комплектующие с характером. Собираем вручную, тестируем 48 часов и
              доставляем по всей России.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="group">
                <Link href="/catalog?category=ready-pc">
                  Выбрать компьютер
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/builder">
                  <Zap className="size-4 text-accent" />
                  Собрать свой
                </Link>
              </Button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2">
                  <span className="font-display text-xl font-bold text-white sm:text-2xl">
                    {stat.value}
                  </span>
                  <span className="text-xs uppercase tracking-[0.16em] text-muted">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-4 text-xs text-muted"
            >
              <span className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-3.5 fill-accent text-accent" />
                ))}
                <span className="ml-1 font-semibold text-white">4.9</span>
                <span>· 1 200+ отзывов</span>
              </span>
              <span className="hidden h-4 w-px bg-white/10 sm:block" />
              <span className="flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-accent" />
                Рассрочка 0% до 24 месяцев
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[560px]"
          >
            <div className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle_at_60%_40%,rgba(0,85,255,0.35),transparent_65%)] blur-2xl" />

            <div className="group relative overflow-hidden rounded-[2rem] border border-white/[0.12] bg-surface/60 p-2 shadow-[0_60px_140px_-50px_rgba(0,0,0,0.95)] backdrop-blur-xl">
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.6rem] bg-[#08080D] sm:aspect-[4/4.1]">
                <Image
                  src="/images/products/hero.webp"
                  alt="Игровой компьютер TITAN Nova с подсветкой"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 520px"
                  className="object-cover transition-transform duration-1000 ease-smooth group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-transparent to-transparent opacity-90" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(0,163,255,0.18),transparent_50%)]" />

                <div className="absolute left-4 top-4 flex flex-col gap-2">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-[#0A0A0F]/70 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                    <Gauge className="size-3.5 text-accent" />
                    4K · 240 FPS
                  </span>
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-[#0A0A0F]/70 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                    <Cpu className="size-3.5 text-accent" />
                    i9 · RTX 4090
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4">
                  <div className="flex items-end justify-between gap-3 rounded-2xl border border-white/10 bg-[#0A0A0F]/65 p-3.5 backdrop-blur-xl">
                    <div>
                      <div className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-accent">
                        Хит продаж
                      </div>
                      <div className="mt-1 font-display text-lg font-bold leading-none text-white">
                        TITAN Nova
                      </div>
                      <div className="mt-1.5 text-xs text-muted">RTX 4090 · 64 ГБ DDR5</div>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-lg font-bold text-white">
                        {new Intl.NumberFormat("ru-RU").format(449990)} ₽
                      </div>
                      <div className="text-[0.65rem] text-muted line-through">
                        {new Intl.NumberFormat("ru-RU").format(489990)} ₽
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 top-16 hidden animate-float rounded-2xl border border-white/10 bg-surface/85 px-4 py-3 shadow-card backdrop-blur-xl sm:block lg:-right-7">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-success/15 text-success">
                  <Zap className="size-4" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-white">Сборка за 24 часа</div>
                  <div className="text-[0.65rem] text-muted">в наличии в СПб</div>
                </div>
              </div>
            </div>

            <div className="absolute -left-3 bottom-24 hidden animate-float rounded-2xl border border-white/10 bg-surface/85 px-4 py-3 shadow-card backdrop-blur-xl [animation-delay:-3s] sm:block lg:-left-8">
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  {["АС", "МК", "ДВ"].map((initials) => (
                    <span
                      key={initials}
                      className="grid size-7 place-items-center rounded-full border border-surface bg-gradient-to-br from-primary to-accent text-[0.55rem] font-bold text-white"
                    >
                      {initials}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">12 400+ геймеров</div>
                  <div className="text-[0.65rem] text-muted">уже играют на TITAN</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 text-xs text-muted sm:mt-20 lg:mt-24">
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-success" />
            В наличии в Санкт-Петербурге
          </span>
          <span className="hidden items-center gap-2 sm:flex">
            <Zap className="size-3.5 text-accent" />
            Самовывоз из шоурума сегодня
          </span>
          <span className="flex items-center gap-2">
            <Gauge className="size-3.5 text-accent" />
            Тесты в играх и рендере
          </span>
          <a
            href={siteConfig.phoneHref}
            className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-accent"
          >
            {siteConfig.phone}
            <ArrowRight className="size-3.5 -rotate-45" />
          </a>
        </div>
      </div>
    </section>
  );
}
