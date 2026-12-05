"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories, isCategorySlug, type CategorySlug } from "@/lib/categories";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/product-types";

interface CatalogFiltersProps {
  products: Product[];
  bounds: { min: number; max: number };
  queryString: string;
  onNavigate?: () => void;
}

interface SpecGroup {
  param: string;
  label: string;
  options: { value: string; label: string }[];
}

const specConfig: Partial<Record<CategorySlug, SpecGroup[]>> = {
  cpu: [
    {
      param: "socket",
      label: "Сокет",
      options: [
        { value: "LGA1700", label: "Intel LGA1700" },
        { value: "AM5", label: "AMD AM5" },
      ],
    },
  ],
  motherboard: [
    {
      param: "socket",
      label: "Сокет",
      options: [
        { value: "LGA1700", label: "Intel LGA1700" },
        { value: "AM5", label: "AMD AM5" },
      ],
    },
    {
      param: "memory",
      label: "Тип памяти",
      options: [{ value: "DDR5", label: "DDR5" }],
    },
    {
      param: "form",
      label: "Форм-фактор",
      options: [
        { value: "ATX", label: "ATX" },
        { value: "E-ATX", label: "E-ATX" },
        { value: "Micro-ATX", label: "Micro-ATX" },
      ],
    },
  ],
  gpu: [
    {
      param: "length",
      label: "Длина видеокарты",
      options: [
        { value: "300", label: "до 300 мм" },
        { value: "320", label: "до 320 мм" },
      ],
    },
  ],
  ram: [
    {
      param: "memory",
      label: "Тип памяти",
      options: [{ value: "DDR5", label: "DDR5" }],
    },
    {
      param: "capacity",
      label: "Объём комплекта",
      options: [
        { value: "32", label: "32 ГБ" },
        { value: "64", label: "64 ГБ" },
      ],
    },
  ],
  ssd: [
    {
      param: "capacity",
      label: "Объём",
      options: [
        { value: "1000", label: "от 1 ТБ" },
        { value: "2000", label: "от 2 ТБ" },
      ],
    },
  ],
  psu: [
    {
      param: "wattage",
      label: "Мощность",
      options: [
        { value: "750", label: "от 750 Вт" },
        { value: "1000", label: "от 1000 Вт" },
      ],
    },
  ],
  case: [
    {
      param: "form",
      label: "Поддержка плат",
      options: [
        { value: "E-ATX", label: "E-ATX" },
        { value: "ATX", label: "ATX" },
        { value: "Micro-ATX", label: "Micro-ATX" },
        { value: "Mini-ITX", label: "Mini-ITX" },
      ],
    },
  ],
  cooling: [
    {
      param: "socket",
      label: "Поддержка сокетов",
      options: [
        { value: "LGA1700", label: "Intel LGA1700" },
        { value: "AM5", label: "AMD AM5" },
      ],
    },
  ],
};

function parseList(value: string | null) {
  return value ? value.split(",").filter(Boolean) : [];
}

export function CatalogFilters({
  products,
  bounds,
  queryString,
  onNavigate,
}: CatalogFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useMemo(() => new URLSearchParams(queryString), [queryString]);

  const categoryParam = params.get("category");
  const category = isCategorySlug(categoryParam) ? categoryParam : null;
  const selectedBrands = parseList(params.get("brands"));
  const inStockOnly = params.get("stock") === "1";

  const parsePrice = (value: string | null, fallback: number) => {
    if (!value) return fallback;
    const parsed = Number(value);
    return Number.isFinite(parsed)
      ? Math.min(Math.max(parsed, bounds.min), bounds.max)
      : fallback;
  };

  const [price, setPrice] = useState<[number, number]>([
    parsePrice(params.get("min"), bounds.min),
    parsePrice(params.get("max"), bounds.max),
  ]);
  const [search, setSearch] = useState(params.get("q") ?? "");

  useEffect(() => {
    setPrice([
      parsePrice(params.get("min"), bounds.min),
      parsePrice(params.get("max"), bounds.max),
    ]);
    setSearch(params.get("q") ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, bounds.min, bounds.max]);

  const categoryProducts = useMemo(
    () => (category ? products.filter((product) => product.category === category) : products),
    [products, category],
  );

  const brandCounts = useMemo(() => {
    const map = new Map<string, number>();
    categoryProducts.forEach((product) => {
      map.set(product.brand, (map.get(product.brand) ?? 0) + 1);
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "ru"));
  }, [categoryProducts]);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((product) => {
      map.set(product.category, (map.get(product.category) ?? 0) + 1);
    });
    return map;
  }, [products]);

  const specGroups = category ? specConfig[category] ?? [] : [];

  const update = (updates: Record<string, string | null>, resetPage = true) => {
    const next = new URLSearchParams(params.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (!value) next.delete(key);
      else next.set(key, value);
    });
    if (resetPage) next.delete("page");
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    onNavigate?.();
  };

  const toggleListValue = (key: string, value: string) => {
    const current = parseList(params.get(key));
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    update({ [key]: next.length ? next.join(",") : null });
  };

  const setCategory = (slug: CategorySlug | null) => {
    const next = new URLSearchParams();
    if (slug) next.set("category", slug);
    const q = params.get("q");
    const sort = params.get("sort");
    if (q) next.set("q", q);
    if (sort) next.set("sort", sort);
    router.replace(next.toString() ? `${pathname}?${next.toString()}` : pathname, {
      scroll: false,
    });
    onNavigate?.();
  };

  const reset = () => {
    router.replace(pathname, { scroll: false });
    onNavigate?.();
  };

  const activeCount =
    selectedBrands.length +
    (inStockOnly ? 1 : 0) +
    (price[0] !== bounds.min || price[1] !== bounds.max ? 1 : 0) +
    specGroups.reduce((sum, group) => sum + parseList(params.get(group.param)).length, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <SlidersHorizontal className="size-4 text-accent" />
          Фильтры
          {activeCount > 0 && (
            <span className="rounded-full bg-accent/15 px-1.5 py-0.5 text-[0.6rem] font-bold text-accent">
              {activeCount}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={reset}
          className="flex items-center gap-1 text-[0.7rem] text-muted transition-colors hover:text-white"
        >
          <RotateCcw className="size-3" />
          Сбросить
        </button>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          update({ q: search.trim() || null });
        }}
        className="relative"
      >
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Поиск в каталоге"
          className="h-10 pl-9 pr-16 text-xs"
          aria-label="Поиск в каталоге"
        />
        <button
          type="submit"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md bg-white/[0.06] px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-muted transition-colors hover:bg-accent/15 hover:text-accent"
        >
          Найти
        </button>
      </form>

      <div>
        <div className="mb-2.5 text-2xs font-semibold uppercase tracking-[0.18em] text-muted">
          Категория
        </div>
        <div className="flex flex-col gap-0.5">
          <button
            type="button"
            onClick={() => setCategory(null)}
            className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
              !category ? "bg-accent/10 font-semibold text-accent" : "text-white/75 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            Все товары
            <span className="text-[0.65rem] text-muted">{products.length}</span>
          </button>
          {categories.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setCategory(item.slug)}
              className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                category === item.slug
                  ? "bg-accent/10 font-semibold text-accent"
                  : "text-white/75 hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              <span className="truncate">{item.name}</span>
              <span className="text-[0.65rem] text-muted">{categoryCounts.get(item.slug) ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-white/[0.07] pt-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-2xs font-semibold uppercase tracking-[0.18em] text-muted">
            Цена
          </div>
          <div className="text-[0.65rem] text-muted">₽</div>
        </div>
        <Slider
          min={bounds.min}
          max={bounds.max}
          step={1000}
          value={price}
          onValueChange={(value) => setPrice([value[0], value[1]])}
          onValueCommit={(value) =>
            update({
              min: value[0] > bounds.min ? String(value[0]) : null,
              max: value[1] < bounds.max ? String(value[1]) : null,
            })
          }
          minStepsBetweenThumbs={1}
        />
        <div className="mt-3 flex items-center justify-between gap-2 text-[0.7rem]">
          <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-white">
            {formatPrice(price[0])}
          </span>
          <span className="text-muted">—</span>
          <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-white">
            {formatPrice(price[1])}
          </span>
        </div>
      </div>

      <div className="border-t border-white/[0.07] pt-5">
        <div className="mb-3 text-2xs font-semibold uppercase tracking-[0.18em] text-muted">
          Бренд
        </div>
        <div className="flex max-h-56 flex-col gap-2.5 overflow-y-auto pr-1">
          {brandCounts.map(([brand, count]) => (
            <label
              key={brand}
              className="flex cursor-pointer items-center gap-2.5 text-xs text-white/75 transition-colors hover:text-white"
            >
              <Checkbox
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => toggleListValue("brands", brand)}
              />
              <span className="flex-1 truncate">{brand}</span>
              <span className="text-[0.65rem] text-muted">{count}</span>
            </label>
          ))}
        </div>
      </div>

      {specGroups.length > 0 && (
        <div className="border-t border-white/[0.07] pt-5">
          <div className="mb-3 text-2xs font-semibold uppercase tracking-[0.18em] text-muted">
            Характеристики
          </div>
          <div className="flex flex-col gap-5">
            {specGroups.map((group) => {
              const selected = parseList(params.get(group.param));
              return (
                <div key={group.param}>
                  <div className="mb-2 text-[0.7rem] font-medium text-white/80">{group.label}</div>
                  <div className="flex flex-col gap-2">
                    {group.options.map((option) => (
                      <label
                        key={option.value}
                        className="flex cursor-pointer items-center gap-2.5 text-xs text-white/70 transition-colors hover:text-white"
                      >
                        <Checkbox
                          checked={selected.includes(option.value)}
                          onCheckedChange={() => toggleListValue(group.param, option.value)}
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="border-t border-white/[0.07] pt-5">
        <label className="flex cursor-pointer items-center gap-2.5 text-xs text-white/75">
          <Checkbox
            checked={inStockOnly}
            onCheckedChange={(checked) => update({ stock: checked === true ? "1" : null })}
          />
          Только в наличии
        </label>
      </div>

      <Button type="button" variant="secondary" size="sm" onClick={reset} className="w-full">
        <RotateCcw className="size-3.5" />
        Сбросить фильтры
      </Button>
    </div>
  );
}
