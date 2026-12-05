"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, Plus, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { RatingStars } from "@/components/shared/rating-stars";
import { Price } from "@/components/shared/price";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/product-types";
import { useCartStore } from "@/store/cart";
import { useUIStore } from "@/store/ui";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

export function ProductCard({ product, priority = false, className }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUIStore((state) => state.openCart);
  const [added, setAdded] = useState(false);

  const addToCart = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    addItem(product.id);
    setAdded(true);

    toast.success("Добавлено в корзину", {
      description: product.name,
      action: {
        label: "Открыть",
        onClick: openCart,
      },
    });

    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/70 transition-all duration-500 ease-smooth hover:-translate-y-1 hover:border-accent/25 hover:shadow-[0_30px_70px_-40px_rgba(0,85,255,0.65)]",
        className,
      )}
    >
      <div className="relative">
        <Link
          href={`/product/${product.slug}`}
          className="relative block aspect-[4/3] overflow-hidden bg-[#0C0C14]"
          aria-label={product.name}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(0,85,255,0.16),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.06]"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0C0C14]/80 to-transparent opacity-60" />

          <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
            {product.badge && (
              <Badge variant={product.isHit ? "accent" : "solid"}>{product.badge}</Badge>
            )}
            {product.isNew && <Badge variant="success">Новинка</Badge>}
            {product.oldPrice && (
              <Badge variant="danger">
                −{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
              </Badge>
            )}
          </div>

          {!product.inStock && (
            <div className="absolute inset-0 grid place-items-center bg-[#05050A]/60 backdrop-blur-[2px]">
              <span className="rounded-full border border-white/15 bg-surface/90 px-3 py-1.5 text-2xs font-semibold uppercase tracking-wider text-white">
                Под заказ
              </span>
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={addToCart}
          aria-label={`Добавить ${product.name} в корзину`}
          className={cn(
            "absolute bottom-3 right-3 grid size-10 place-items-center rounded-xl border backdrop-blur-md transition-all duration-300",
            added
              ? "border-success/40 bg-success text-[#04120C]"
              : "border-white/15 bg-[#0A0A0F]/70 text-white hover:border-accent/60 hover:bg-accent hover:text-[#04121F]",
          )}
        >
          {added ? (
            <Check className="size-4" strokeWidth={3} />
          ) : (
            <ShoppingBag className="size-4" />
          )}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-2xs font-semibold uppercase tracking-[0.14em] text-muted">
            {product.brand}
          </span>
          <RatingStars
            rating={product.rating}
            reviewCount={product.reviewCount}
            showValue={false}
          />
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="mt-2 line-clamp-2 text-[0.95rem] font-semibold leading-snug text-white transition-colors group-hover:text-accent"
        >
          {product.name}
        </Link>

        <p className="mt-1.5 line-clamp-1 text-xs text-muted">{product.shortDescription}</p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <Price price={product.price} oldPrice={product.oldPrice} size="sm" />
          <span className="flex shrink-0 items-center gap-1 text-2xs text-muted">
            <span className="size-1.5 rounded-full bg-success" />
            В наличии
          </span>
        </div>
      </div>
    </article>
  );
}
