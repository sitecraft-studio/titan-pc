import { brands } from "@/data/brands";
import { cn } from "@/lib/utils";

function MarqueeRow({ reverse = false }: { reverse?: boolean }) {
  const list = reverse ? [...brands].reverse() : brands;
  const items = [...list, ...list];

  return (
    <div className="flex w-max animate-marquee items-center gap-10 group-hover:[animation-play-state:paused] sm:gap-14">
      {items.map((brand, index) => (
        <div
          key={`${brand.name}-${index}`}
          className="flex items-baseline gap-3 opacity-60 transition-opacity duration-300 hover:opacity-100"
        >
          <span className="font-display text-lg font-bold uppercase tracking-tight text-white sm:text-xl">
            {brand.name}
          </span>
          <span className="text-[0.6rem] font-medium uppercase tracking-[0.2em] text-muted">
            {brand.tagline}
          </span>
        </div>
      ))}
    </div>
  );
}

export function BrandsMarquee() {
  return (
    <section className="relative border-y border-white/[0.06] bg-[#08080D] py-10 sm:py-12">
      <div className="container mb-6 flex flex-wrap items-center justify-between gap-2">
        <div className="text-2xs font-semibold uppercase tracking-[0.22em] text-muted">
          Работаем с официальными поставщиками
        </div>
        <div className="flex items-center gap-2 text-2xs text-muted">
          <span className="size-1.5 rounded-full bg-success" />
          Гарантия производителей
        </div>
      </div>

      <div className="group relative flex flex-col gap-5 overflow-hidden">
        <div className={cn("mask-fade-x flex")}>
          <MarqueeRow />
        </div>
        <div className="mask-fade-x flex">
          <MarqueeRow reverse />
        </div>
      </div>
    </section>
  );
}
