"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/product-types";

interface ProductGalleryProps {
  product: Product;
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const images = product.gallery.length ? product.gallery : [product.image];
  const [active, setActive] = useState(0);

  const go = (direction: number) => {
    setActive((current) => (current + direction + images.length) % images.length);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="group relative aspect-square overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0C0C14]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(0,85,255,0.2),transparent_65%)]" />
        <div className="absolute inset-0 bg-grid-lines bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

        <Image
          key={images[active]}
          src={images[active]}
          alt={`${product.name} — фото ${active + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
        />

        <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/[0.06]" />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Предыдущее фото"
              className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#0A0A0F]/70 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:border-accent/50 hover:text-accent group-hover:opacity-100"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Следующее фото"
              className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#0A0A0F]/70 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:border-accent/50 hover:text-accent group-hover:opacity-100"
            >
              <ChevronRight className="size-4" />
            </button>
          </>
        )}

        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0A0A0F]/70 px-2.5 py-1 text-[0.65rem] font-medium text-white/80 backdrop-blur-md">
          <Expand className="size-3" />
          {active + 1} / {images.length}
        </div>
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2.5">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Показать фото ${index + 1}`}
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-xl border bg-[#0C0C14] transition-all duration-300",
                index === active
                  ? "border-accent/60 shadow-glow-sm"
                  : "border-white/[0.07] opacity-60 hover:border-white/20 hover:opacity-100",
              )}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="(max-width: 1024px) 25vw, 14vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
