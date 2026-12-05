"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { MegaMenu } from "@/components/layout/mega-menu";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { useCartCount } from "@/store/cart";
import { useUIStore } from "@/store/ui";
import { useMounted } from "@/hooks/use-mounted";

const navItems = [
  { title: "Готовые ПК", href: "/catalog?category=ready-pc", highlight: true },
  { title: "Конфигуратор", href: "/builder" },
  { title: "Доставка", href: "/#delivery" },
  { title: "О нас", href: "/#about" },
];

export function Header() {
  const pathname = usePathname();
  const mounted = useMounted();
  const cartCount = useCartCount();
  const openCart = useUIStore((state) => state.openCart);
  const openSearch = useUIStore((state) => state.openSearch);
  const setMobileMenuOpen = useUIStore((state) => state.setMobileMenuOpen);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={cn(
          "sticky top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.08] bg-[#0A0A0F]/85 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
            : "border-b border-transparent bg-[#0A0A0F]/60 backdrop-blur-xl",
        )}
      >
        <div className="container relative">
          <div className="flex h-16 items-center justify-between gap-4 lg:h-[76px]">
            <Logo className="shrink-0" />

            <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Основная навигация">
              <button
                type="button"
                onMouseEnter={() => setMegaOpen(true)}
                onClick={() => setMegaOpen((value) => !value)}
                aria-expanded={megaOpen}
                className={cn(
                  "flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-sm font-medium transition-colors",
                  megaOpen ? "text-white" : "text-white/80 hover:text-white",
                )}
              >
                Каталог
                <ChevronDown
                  className={cn(
                    "size-3.5 text-muted transition-transform duration-300",
                    megaOpen && "rotate-180 text-accent",
                  )}
                />
              </button>

              {navItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className={cn(
                    "flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-sm font-medium text-white/80 transition-colors hover:text-white",
                    item.highlight && "text-white",
                  )}
                >
                  {item.highlight && <Sparkles className="size-3.5 text-accent" />}
                  {item.title}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={openSearch}
                className="hidden h-10 w-44 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-left text-sm text-muted transition-colors hover:border-white/20 hover:bg-white/[0.05] md:flex xl:w-52"
              >
                <Search className="size-4 shrink-0" />
                <span className="flex-1 truncate">Поиск</span>
                <kbd className="rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 text-[0.6rem] font-semibold">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={openSearch}
                className="grid size-10 place-items-center rounded-xl text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white md:hidden"
                aria-label="Поиск"
              >
                <Search className="size-5" />
              </button>

              <a
                href={siteConfig.phoneHref}
                className="hidden flex-col items-end px-2 2xl:flex"
              >
                <span className="whitespace-nowrap text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                  {siteConfig.workingHours}
                </span>
                <span className="text-sm font-semibold text-white transition-colors hover:text-accent">
                  {siteConfig.phone}
                </span>
              </a>

              <Link
                href="/#contacts"
                className="hidden size-10 place-items-center rounded-xl text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white lg:grid"
                aria-label="Личный кабинет"
              >
                <User className="size-5" />
              </Link>

              <button
                type="button"
                onClick={openCart}
                className="group relative grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-all hover:border-accent/40 hover:bg-accent/10"
                aria-label="Открыть корзину"
              >
                <ShoppingBag className="size-[18px] transition-transform duration-300 group-hover:-translate-y-0.5" />
                {mounted && cartCount > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 grid min-w-[18px] place-items-center rounded-full bg-gradient-to-r from-primary to-accent px-1 text-[0.6rem] font-bold leading-[18px] text-white shadow-glow-sm">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="grid size-10 place-items-center rounded-xl text-white transition-colors hover:bg-white/[0.06] lg:hidden"
                aria-label="Открыть меню"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>

          <MegaMenu open={megaOpen} onNavigate={() => setMegaOpen(false)} />
        </div>
      </header>

      <MobileMenu />
    </>
  );
}
