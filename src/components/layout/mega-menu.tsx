"use client";

import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { categories } from "@/lib/categories";
import { cn } from "@/lib/utils";

interface MegaMenuProps {
  open: boolean;
  onNavigate: () => void;
}

export function MegaMenu({ open, onNavigate }: MegaMenuProps) {
  return (
    <div
      className={cn(
        "absolute left-0 right-0 top-full pt-3 transition-all duration-300 ease-smooth",
        open
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-1 opacity-0",
      )}
    >
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-surface/95 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)] backdrop-blur-2xl">
        <div className="grid gap-1 p-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.slug}
                href={`/catalog?category=${category.slug}`}
                onClick={onNavigate}
                className="group flex items-start gap-3 rounded-2xl p-3.5 transition-colors hover:bg-white/[0.05]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent transition-all duration-300 group-hover:border-accent/30 group-hover:bg-accent/10">
                  <Icon className="size-[18px]" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-white">
                    {category.name}
                    <ArrowRight className="size-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                  </span>
                  <span className="mt-0.5 line-clamp-1 text-xs text-muted">
                    {category.description}
                  </span>
                </span>
              </Link>
            );
          })}

          <Link
            href="/builder"
            onClick={onNavigate}
            className="group relative overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent p-4 transition-colors hover:border-accent/40 sm:col-span-2 lg:col-span-4"
          >
            <span className="absolute -right-6 -top-6 size-28 rounded-full bg-accent/20 blur-2xl transition-all duration-500 group-hover:bg-accent/30" />
            <span className="relative flex flex-wrap items-center justify-between gap-3">
              <span>
                <span className="label-eyebrow">
                  <Flame className="size-3" />
                  Конфигуратор
                </span>
                <span className="mt-2 block font-display text-base font-bold text-white">
                  Соберите свой TITAN за 5 минут
                </span>
                <span className="mt-1 block text-xs text-muted">
                  Проверка совместимости, расчёт мощности и цены в реальном времени
                </span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#0A0A0F] transition-transform duration-300 group-hover:translate-x-1">
                Начать сборку
                <ArrowRight className="size-3.5" />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
