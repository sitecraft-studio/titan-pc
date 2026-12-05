"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/product-types";

interface HitsCarouselProps {
  products: Product[];
}

export function HitsCarousel({ products }: HitsCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const update = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * (el.clientWidth * 0.7), behavior: "smooth" });
  };

  return (
    <section className="section relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-1/3 size-[420px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="container relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Хиты продаж"
            title="Выбор геймеров"
            description="Самые популярные сборки и комплектующие этой осени. В наличии на складе в Санкт-Петербурге."
            className="flex-1"
          />

          <div className="flex items-center gap-2">
            <Link
              href="/catalog?sort=popular"
              className="mr-1 hidden items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-accent sm:flex"
            >
              Все хиты
              <ArrowRight className="size-4" />
            </Link>
            <button
              type="button"
              onClick={() => scroll(-1)}
              disabled={!canLeft}
              aria-label="Предыдущие товары"
              className={cn(
                "grid size-10 place-items-center rounded-xl border transition-all",
                canLeft
                  ? "border-white/15 bg-white/[0.04] text-white hover:border-accent/50 hover:bg-accent/10"
                  : "cursor-not-allowed border-white/[0.06] text-white/20",
              )}
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              disabled={!canRight}
              aria-label="Следующие товары"
              className={cn(
                "grid size-10 place-items-center rounded-xl border transition-all",
                canRight
                  ? "border-white/15 bg-white/[0.04] text-white hover:border-accent/50 hover:bg-accent/10"
                  : "cursor-not-allowed border-white/[0.06] text-white/20",
              )}
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="relative mt-8">
          <div
            ref={scrollerRef}
            onScroll={update}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
          >
            {products.map((product, index) => (
              <div
                key={product.id}
                className="w-[272px] min-w-[272px] snap-start sm:w-[300px] sm:min-w-[300px]"
              >
                <ProductCard product={product} priority={index < 3} className="h-full" />
              </div>
            ))}

            <Link
              href="/catalog?sort=popular"
              className="group flex w-[220px] min-w-[220px] snap-start flex-col items-start justify-between rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-6 transition-colors hover:border-accent/40 hover:bg-accent/[0.04]"
            >
              <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-accent">
                <Flame className="size-5" />
              </span>
              <span>
                <span className="font-display text-lg font-bold text-white">
                  Все хиты
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-muted">
                  Смотрите полный рейтинг популярных товаров
                </span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                  Перейти <ArrowRight className="size-3.5" />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
