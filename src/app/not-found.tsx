import Link from "next/link";
import { ArrowRight, Compass, Home, SearchX, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/categories";

export default function NotFound() {
  return (
    <div className="relative overflow-hidden pb-24 pt-32 md:pt-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-hero-glow opacity-60" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-grid-lines bg-grid opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute left-1/2 top-24 size-[420px] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />

      <div className="container relative">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="grid size-16 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.03]">
            <SearchX className="size-7 text-accent" strokeWidth={1.5} />
          </span>
          <div className="mt-6 font-display text-[5rem] font-black leading-none tracking-tighter text-gradient-blue sm:text-[7rem]">
            404
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Страница потерялась
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Возможно, товар распродан или ссылка устарела. Загляните в каталог — там
            готовые ПК TITAN и комплектующие для апгрейда.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-2">
            <Button asChild size="lg">
              <Link href="/">
                <Home className="size-4" />
                На главную
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/catalog">
                <Compass className="size-4" />
                В каталог
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href="/builder">
                <Wand2 className="size-4" />
                Собрать ПК
              </Link>
            </Button>
          </div>

          <div className="mt-10 w-full rounded-2xl border border-white/[0.07] bg-surface/50 p-4">
            <div className="text-2xs font-semibold uppercase tracking-[0.18em] text-muted">
              Популярные разделы
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {categories.slice(0, 6).map((category) => (
                <Link
                  key={category.slug}
                  href={`/catalog?category=${category.slug}`}
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/75 transition-colors hover:border-accent/30 hover:text-accent"
                >
                  {category.name}
                  <ArrowRight className="size-3" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
