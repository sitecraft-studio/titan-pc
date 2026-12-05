"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Clock3, Flame, Search, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { searchProducts, getHitProducts } from "@/data/products";
import { categories } from "@/lib/categories";
import { formatPrice } from "@/lib/utils";
import { useUIStore } from "@/store/ui";

const popularQueries = ["RTX 4090", "7800X3D", "DDR5", "SSD 2 ТБ", "Монитор OLED"];

export function SearchDialog() {
  const { searchOpen, closeSearch } = useUIStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => searchProducts(query, 7), [query]);
  const hits = useMemo(() => getHitProducts().slice(0, 4), []);

  useEffect(() => {
    if (!searchOpen) setQuery("");
  }, [searchOpen]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        useUIStore.getState().openSearch();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const goToCatalog = (value: string) => {
    closeSearch();
    router.push(`/catalog?q=${encodeURIComponent(value)}`);
  };

  return (
    <Dialog open={searchOpen} onOpenChange={(open) => (open ? null : closeSearch())}>
      <DialogContent
        hideClose
        className="top-[8%] max-w-2xl translate-y-0 gap-0 overflow-hidden p-0 sm:top-[12%]"
      >
        <DialogTitle className="sr-only">Поиск по каталогу</DialogTitle>

        <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-4">
          <Search className="size-5 shrink-0 text-accent" />
          <input
            ref={inputRef}
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && query.trim()) goToCatalog(query.trim());
            }}
            placeholder="Видеокарта, процессор, готовый ПК…"
            className="h-8 w-full bg-transparent text-base text-white outline-none placeholder:text-muted/60"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-lg p-1.5 text-muted transition-colors hover:bg-white/[0.06] hover:text-white"
              aria-label="Очистить"
            >
              <X className="size-4" />
            </button>
          ) : (
            <kbd className="hidden shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-1 text-[0.6rem] font-semibold text-muted sm:block">
              ESC
            </kbd>
          )}
        </div>

        <div className="max-h-[min(60vh,480px)] overflow-y-auto p-3">
          {!query && (
            <div className="p-2">
              <div className="mb-2 px-1 text-2xs font-semibold uppercase tracking-[0.2em] text-muted">
                Популярные запросы
              </div>
              <div className="flex flex-wrap gap-2">
                {popularQueries.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setQuery(item)}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-accent/30 hover:text-accent"
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="mb-2 mt-6 px-1 text-2xs font-semibold uppercase tracking-[0.2em] text-muted">
                Хиты продаж
              </div>
              <div className="grid gap-1">
                {hits.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={closeSearch}
                    className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/[0.05]"
                  >
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-lg border border-white/[0.06] bg-surface-light">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="44px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-white">
                        {product.name}
                      </span>
                      <span className="text-xs text-muted">{product.brand}</span>
                    </span>
                    <span className="shrink-0 text-xs font-semibold text-white">
                      {formatPrice(product.price)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {query && results.length === 0 && (
            <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
              <span className="grid size-12 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.03]">
                <Search className="size-5 text-muted" />
              </span>
              <p className="mt-2 text-sm font-semibold text-white">Ничего не найдено</p>
              <p className="max-w-xs text-xs leading-relaxed text-muted">
                Попробуйте другой запрос или посмотрите весь каталог — там 40+ позиций.
              </p>
              <Link
                href="/catalog"
                onClick={closeSearch}
                className="mt-3 text-xs font-semibold text-accent hover:underline"
              >
                Открыть каталог
              </Link>
            </div>
          )}

          {query && results.length > 0 && (
            <div className="grid gap-1">
              <div className="px-2 py-1.5 text-2xs font-semibold uppercase tracking-[0.2em] text-muted">
                Найдено {results.length}
              </div>
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  onClick={closeSearch}
                  className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white/[0.05]"
                >
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-white/[0.06] bg-surface-light">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="48px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-white">
                      {product.name}
                    </span>
                    <span className="line-clamp-1 text-xs text-muted">
                      {product.shortDescription}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-white">
                    {formatPrice(product.price)}
                  </span>
                </Link>
              ))}
              <button
                type="button"
                onClick={() => goToCatalog(query.trim())}
                className="mt-1 flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-accent/30 hover:text-accent"
              >
                Все результаты по запросу «{query.trim()}»
                <ArrowRight className="size-4" />
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-white/[0.02] px-5 py-3 text-[0.65rem] text-muted">
          <span className="flex items-center gap-1.5">
            <Clock3 className="size-3.5" />
            Поиск по 40+ товарам каталога
          </span>
          <span className="hidden items-center gap-1.5 sm:flex">
            <Flame className="size-3.5 text-accent" />
            Не нашли? Напишите в Telegram
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
