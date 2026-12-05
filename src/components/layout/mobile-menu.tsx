"use client";

import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone, Search } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Logo } from "@/components/shared/logo";
import { categories } from "@/lib/categories";
import { mainNav, siteConfig } from "@/lib/site";
import { useUIStore } from "@/store/ui";

export function MobileMenu() {
  const { mobileMenuOpen, setMobileMenuOpen, openSearch } = useUIStore();

  const close = () => setMobileMenuOpen(false);

  return (
    <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <SheetContent side="left" className="w-full max-w-sm gap-0 overflow-y-auto p-0">
        <SheetHeader className="border-b border-white/[0.08]">
          <Logo />
          <SheetTitle className="sr-only">Меню</SheetTitle>
          <SheetDescription className="sr-only">
            Навигация по магазину PLAYZONE SPb
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-6 p-5">
          <button
            type="button"
            onClick={() => {
              close();
              openSearch();
            }}
            className="flex h-11 items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-muted"
          >
            <Search className="size-4" />
            Поиск по каталогу
          </button>

          <nav className="flex flex-col" aria-label="Мобильная навигация">
            <Link
              href="/catalog"
              onClick={close}
              className="flex items-center justify-between border-b border-white/[0.06] py-3.5 text-base font-semibold text-white"
            >
              Каталог
              <ArrowRight className="size-4 text-accent" />
            </Link>
            {mainNav.slice(1).map((item) => (
              <Link
                key={item.title}
                href={item.href}
                onClick={close}
                className="flex items-center justify-between border-b border-white/[0.06] py-3.5 text-sm font-medium text-white/85 transition-colors hover:text-white"
              >
                {item.title}
                <ArrowRight className="size-4 text-muted" />
              </Link>
            ))}
          </nav>

          <div>
            <div className="mb-3 text-2xs font-semibold uppercase tracking-[0.2em] text-muted">
              Категории
            </div>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Link
                    key={category.slug}
                    href={`/catalog?category=${category.slug}`}
                    onClick={close}
                    className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-white/85 transition-colors hover:border-accent/30 hover:text-white"
                  >
                    <Icon className="size-4 shrink-0 text-accent" strokeWidth={1.75} />
                    <span className="truncate">{category.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-accent/20 bg-gradient-to-br from-primary/15 to-accent/5 p-4">
            <div className="font-display text-sm font-bold text-white">
              Соберите свой TITAN
            </div>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Конфигуратор проверит совместимость и посчитает мощность.
            </p>
            <Link
              href="/builder"
              onClick={close}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-accent"
            >
              Начать сборку <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-white/[0.08] pt-5 text-xs text-muted">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-2 font-semibold text-white"
            >
              <Phone className="size-4 text-accent" />
              {siteConfig.phone}
            </a>
            <span className="flex items-center gap-2">
              <Clock className="size-4 text-accent" />
              {siteConfig.workingHours}
            </span>
            <span className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
              {siteConfig.address}
            </span>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
