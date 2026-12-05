import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PackageOpen, Sparkles, Wand2 } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Button } from "@/components/ui/button";
import { CatalogFilters } from "@/components/catalog/catalog-filters";
import { CatalogToolbar } from "@/components/catalog/catalog-toolbar";
import { CatalogPagination } from "@/components/catalog/catalog-pagination";
import { ProductGrid } from "@/components/product/product-grid";
import { allProducts, getPriceBounds } from "@/data/products";
import { categories } from "@/lib/categories";
import {
  filterCatalog,
  paginateCatalog,
  parseCatalogQuery,
  sortCatalog,
} from "@/lib/catalog";
import { siteConfig } from "@/lib/site";
import { cn, pluralize } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Каталог игровых компьютеров и комплектующих",
  description:
    "Готовые игровые ПК TITAN, видеокарты, процессоры, материнские платы, память, SSD, блоки питания, корпуса, охлаждение, мониторы и периферия. Доставка по Санкт-Петербургу и России.",
  alternates: {
    canonical: "/catalog",
  },
  openGraph: {
    title: `Каталог — ${siteConfig.legalName}`,
    description:
      "37 позиций: готовые сборки TITAN и комплектующие для апгрейда. Гарантия 3 года и сборка в СПб.",
    url: "/catalog",
  },
};

interface CatalogPageProps {
  searchParams: Record<string, string | string[] | undefined>;
}

export default function CatalogPage({ searchParams }: CatalogPageProps) {
  const query = parseCatalogQuery(searchParams);
  const bounds = getPriceBounds();
  const filtered = sortCatalog(filterCatalog(allProducts, query), query.sort);
  const { items, currentPage, totalPages, start, end } = paginateCatalog(
    filtered,
    query.page,
  );

  const activeCategory = query.category
    ? categories.find((category) => category.slug === query.category)
    : null;

  const scopedCount = query.category
    ? allProducts.filter((product) => product.category === query.category).length
    : allProducts.length;

  const heading = query.q
    ? `Поиск: «${query.q}»`
    : activeCategory?.name ?? "Каталог комплектующих";

  const description = query.q
    ? "Результаты поиска по названию, бренду и описанию. Уточните запрос или используйте фильтры слева."
    : activeCategory?.description ??
      "Всё для сборки и апгрейда: готовые ПК TITAN, комплектующие и периферия. Только оригинальные товары с официальной гарантией.";

  return (
    <div className="relative overflow-hidden pb-20 pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-hero-glow opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-grid-lines bg-grid opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute -left-40 top-20 size-[420px] rounded-full bg-primary/15 blur-[140px]" />

      <div className="container relative">
        <Breadcrumbs
          items={[
            { label: "Каталог", href: query.category || query.q ? "/catalog" : undefined },
            ...(activeCategory ? [{ label: activeCategory.name }] : []),
          ]}
        />

        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="label-eyebrow">
              <Sparkles className="size-3" />
              {scopedCount} {pluralize(scopedCount, "позиция", "позиции", "позиций")} в
              наличии
            </div>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {heading}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button asChild variant="secondary" size="sm">
              <Link href="/builder">
                <Wand2 className="size-3.5" />
                Собрать ПК
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/catalog?category=ready-pc">
                Готовые сборки
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1">
          <Link
            href="/catalog"
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
              !query.category
                ? "border-accent/40 bg-accent/15 text-accent"
                : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/20 hover:text-white",
            )}
          >
            Все товары
          </Link>
          {categories.map((category) => {
            const Icon = category.icon;
            const active = query.category === category.slug;
            return (
              <Link
                key={category.slug}
                href={`/catalog?category=${category.slug}`}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "border-accent/40 bg-accent/15 text-accent"
                    : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/20 hover:text-white",
                )}
              >
                <Icon className="size-3.5" />
                {category.name}
              </Link>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr] xl:gap-8">
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-white/[0.07] bg-surface/60 p-5 backdrop-blur-xl">
              <CatalogFilters products={allProducts} bounds={bounds} />
            </div>
          </aside>

          <div className="min-w-0">
            <CatalogToolbar
              products={allProducts}
              bounds={bounds}
              total={filtered.length}
              shown={items.length}
            />

            {items.length > 0 ? (
              <>
                <div className="mt-5">
                  <ProductGrid products={items} priorityCount={4} />
                </div>
                <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-4 text-xs text-muted sm:flex-row">
                  <span>
                    Товары {start + 1}–{end} из {filtered.length}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-success" />
                    Все товары в наличии на складе в СПб
                  </span>
                </div>
                <CatalogPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  params={searchParams}
                />
              </>
            ) : (
              <div className="mt-5 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-surface/40 px-6 py-20 text-center">
                <span className="grid size-16 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.03]">
                  <PackageOpen className="size-7 text-muted" strokeWidth={1.5} />
                </span>
                <h2 className="mt-5 font-display text-xl font-bold text-white">
                  Ничего не нашлось
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  Попробуйте изменить фильтры или сбросить поисковый запрос. А если
                  нужна нестандартная конфигурация — соберите её в конфигураторе.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  <Button asChild>
                    <Link href="/catalog">Сбросить фильтры</Link>
                  </Button>
                  <Button asChild variant="secondary">
                    <Link href="/builder">Открыть конфигуратор</Link>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="relative mt-16 overflow-hidden rounded-3xl border border-white/[0.08] bg-surface/50 p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-accent/15 blur-[100px]" />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="label-eyebrow">
                <Wand2 className="size-3" />
                Нужна помощь с выбором?
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                Соберите ПК с проверкой совместимости
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted">
                Конфигуратор автоматически проверит сокет, память, длину видеокарты и
                мощность блока питания. Сборка и тесты — в подарок.
              </p>
            </div>
            <Button asChild size="lg" className="shrink-0">
              <Link href="/builder">
                Собрать ПК
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
