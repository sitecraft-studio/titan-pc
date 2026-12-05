import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Wand2 } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { categories } from "@/lib/categories";
import { getCategoryCounts, getMinCategoryPrice } from "@/data/products";
import { formatPrice } from "@/lib/utils";

export function CategoriesSection() {
  const counts = getCategoryCounts();
  const readyPc = categories[0];
  const rest = categories.slice(1);
  const minReadyPc = getMinCategoryPrice("ready-pc");

  return (
    <section className="section relative" id="catalog">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Каталог"
            title="Всё для сборки мечты"
            description="Одиннадцать категорий, только оригинальные комплектующие и цены без сюрпризов. Начните с готового ПК или соберите конфигурацию под себя."
            href="/catalog"
            linkLabel="Весь каталог"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <Reveal className="col-span-2 lg:row-span-2" delay={0.05}>
            <Link
              href="/catalog?category=ready-pc"
              className="group relative flex h-full min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl border border-white/[0.08] bg-surface p-6 transition-all duration-500 hover:border-accent/30 sm:min-h-[380px] lg:min-h-[420px]"
            >
              <Image
                src="/images/products/pc-nova.webp"
                alt="Готовые игровые компьютеры TITAN"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 ease-smooth group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-[#05050A]/40 to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(0,163,255,0.18),transparent_55%)]" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0A0A0F]/60 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  <span className="size-1.5 rounded-full bg-success" />
                  {counts["ready-pc"]} моделей в наличии
                </div>
                <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Готовые ПК TITAN
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">
                  Собраны, протестированы и настроены. От 1440p до 4K/240 Гц — с
                  гарантией 3 года.
                </p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <div className="text-sm text-muted">
                    от{" "}
                    <span className="font-display text-lg font-bold text-white">
                      {formatPrice(minReadyPc)}
                    </span>
                  </div>
                  <span className="grid size-11 place-items-center rounded-full border border-white/20 bg-white/[0.06] text-white backdrop-blur-md transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-[#04121F]">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          {rest.map((category, index) => {
            const Icon = category.icon;
            return (
              <Reveal key={category.slug} delay={0.06 + index * 0.03}>
                <Link
                  href={`/catalog?category=${category.slug}`}
                  className="group relative flex h-full min-h-[132px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/60 p-4 transition-all duration-500 ease-smooth hover:-translate-y-1 hover:border-accent/30 hover:bg-surface-light/80 hover:shadow-[0_24px_50px_-30px_rgba(0,85,255,0.6)] sm:min-h-[150px]"
                >
                  <span className="absolute -right-8 -top-8 size-24 rounded-full bg-accent/0 blur-2xl transition-colors duration-500 group-hover:bg-accent/15" />

                  <div className="flex items-start justify-between">
                    <span className="grid size-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent transition-all duration-500 group-hover:border-accent/30 group-hover:bg-accent/10">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </span>
                    <span className="text-2xs font-semibold text-muted">{counts[category.slug]}</span>
                  </div>

                  <div className="relative mt-4">
                    <h3 className="text-sm font-semibold leading-tight text-white">
                      {category.name}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-[0.7rem] text-muted">
                      {category.description}
                    </p>
                  </div>

                  <ArrowUpRight className="absolute bottom-4 right-4 size-4 translate-y-1 text-muted opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-accent group-hover:opacity-100" />
                </Link>
              </Reveal>
            );
          })}

          <Reveal className="col-span-2" delay={0.4}>
            <Link
              href="/builder"
              className="group relative flex h-full min-h-[132px] items-center justify-between gap-4 overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-br from-primary/20 via-accent/[0.08] to-transparent p-5 transition-all duration-500 hover:border-accent/40 sm:min-h-[150px]"
            >
              <span className="absolute -left-10 -top-10 size-40 rounded-full bg-primary/20 blur-3xl" />
              <div className="relative">
                <div className="label-eyebrow">
                  <Wand2 className="size-3" />
                  Конфигуратор
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  Не знаете, что выбрать?
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Соберите ПК за 5 минут — проверим совместимость за вас.
                </p>
              </div>
              <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#0A0A0F] transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="size-5" />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
