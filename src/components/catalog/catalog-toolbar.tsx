"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CatalogFilters } from "@/components/catalog/catalog-filters";
import { catalogSortOptions, parseList } from "@/lib/catalog";
import type { Product } from "@/lib/product-types";

interface CatalogToolbarProps {
  products: Product[];
  bounds: { min: number; max: number };
  total: number;
  shown: number;
  queryString: string;
}

const specKeys = ["socket", "memory", "form", "length", "capacity", "wattage"];

export function CatalogToolbar({
  products,
  bounds,
  total,
  shown,
  queryString,
}: CatalogToolbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useMemo(() => new URLSearchParams(queryString), [queryString]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const sort = params.get("sort") ?? "popular";
  const query = params.get("q");

  const activeCount = useMemo(() => {
    const brands = parseList(params.get("brands")).length;
    const specs = specKeys.reduce(
      (sum, key) => sum + parseList(params.get(key)).length,
      0,
    );
    const stock = params.get("stock") === "1" ? 1 : 0;
    const price =
      params.get("min") || params.get("max") ? 1 : 0;
    return brands + specs + stock + price;
  }, [params]);

  const changeSort = (value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value === "popular") next.delete("sort");
    else next.set("sort", value);
    next.delete("page");
    const queryString = next.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  const clearQuery = () => {
    const next = new URLSearchParams(params.toString());
    next.delete("q");
    next.delete("page");
    const queryString = next.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-surface/50 p-3 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
        <span>
          Показано{" "}
          <span className="font-semibold text-white">{shown}</span> из{" "}
          <span className="font-semibold text-white">{total}</span>
        </span>
        {query && (
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-accent/25 bg-accent/10 px-2 py-1 text-[0.7rem] font-medium text-accent">
            «{query}»
            <button
              type="button"
              onClick={clearQuery}
              aria-label="Сбросить поисковый запрос"
              className="rounded p-0.5 transition-colors hover:bg-accent/20"
            >
              <X className="size-3" />
            </button>
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
          <SheetTrigger asChild>
            <Button variant="secondary" size="sm" className="lg:hidden">
              <SlidersHorizontal className="size-3.5" />
              Фильтры
              {activeCount > 0 && (
                <span className="rounded-full bg-accent/20 px-1.5 py-0.5 text-[0.6rem] font-bold text-accent">
                  {activeCount}
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="gap-0 p-0">
            <SheetHeader className="border-b border-white/[0.08]">
              <SheetTitle>Фильтры каталога</SheetTitle>
              <SheetDescription>
                Подберите комплектующие по цене и характеристикам
              </SheetDescription>
            </SheetHeader>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <CatalogFilters
                products={products}
                bounds={bounds}
                queryString={queryString}
                onNavigate={() => setFiltersOpen(false)}
              />
            </div>
          </SheetContent>
        </Sheet>

        <div className="flex items-center gap-2">
          <span className="hidden text-2xs uppercase tracking-[0.16em] text-muted sm:block">
            Сортировка
          </span>
          <Select value={sort} onValueChange={changeSort}>
            <SelectTrigger className="h-9 w-[185px] rounded-lg text-xs">
              <SelectValue placeholder="Сортировка" />
            </SelectTrigger>
            <SelectContent>
              {catalogSortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
