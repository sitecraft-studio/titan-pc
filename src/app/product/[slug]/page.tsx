import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { SectionHeading } from "@/components/shared/section-heading";
import { RatingStars } from "@/components/shared/rating-stars";
import { Badge } from "@/components/ui/badge";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductPurchasePanel } from "@/components/product/product-purchase-panel";
import { ProductTabs } from "@/components/product/product-tabs";
import { ProductGrid } from "@/components/product/product-grid";
import {
  allProducts,
  getProductBySlug,
  getSimilarProducts,
} from "@/data/products";
import { categoryMap } from "@/lib/categories";
import { absoluteUrl, siteConfig } from "@/lib/site";

interface ProductPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return allProducts.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Товар не найден" };

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: {
      canonical: absoluteUrl(`/product/${product.slug}`),
    },
    openGraph: {
      type: "website",
      title: `${product.name} — ${siteConfig.legalName}`,
      description: product.shortDescription,
      url: absoluteUrl(`/product/${product.slug}`),
      images: [
        {
          url: absoluteUrl(product.image),
          width: 1200,
          height: 900,
          alt: product.name,
        },
      ],
    },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const category = categoryMap[product.category];
  const similar = getSimilarProducts(product, 4);
  const productUrl = absoluteUrl(`/product/${product.slug}`);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: absoluteUrl(product.image),
    sku: product.id,
    brand: { "@type": "Brand", name: product.brand },
    category: category.name,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "RUB",
      price: product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/PreOrder",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: siteConfig.legalName },
    },
  };

  return (
    <div className="relative overflow-hidden pb-20 pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-hero-glow opacity-60" />
      <div className="pointer-events-none absolute -right-32 top-24 size-[460px] rounded-full bg-primary/15 blur-[150px]" />

      <div className="container relative">
        <Breadcrumbs
          items={[
            { label: "Каталог", href: "/catalog" },
            { label: category.name, href: `/catalog?category=${category.slug}` },
            { label: product.name },
          ]}
        />

        <div className="mt-7 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] xl:gap-12">
          <ProductGallery product={product} />

          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              {product.badge && <Badge variant="accent">{product.badge}</Badge>}
              {product.isNew && <Badge variant="success">Новинка</Badge>}
              {product.isHit && <Badge variant="solid">Хит продаж</Badge>}
              <span className="text-2xs uppercase tracking-[0.16em] text-muted">
                Артикул: {product.id}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              <Sparkles className="size-3" />
              {product.brand}
            </div>

            <h1 className="mt-2 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <RatingStars rating={product.rating} size="md" />
              <span className="text-xs text-muted">·</span>
              <Link
                href="#reviews"
                className="text-xs text-muted transition-colors hover:text-accent"
              >
                {product.reviewCount} отзывов
              </Link>
              <span className="text-xs text-muted">·</span>
              <span className="flex items-center gap-1.5 text-xs text-success">
                <span className="size-1.5 rounded-full bg-success" />
                {product.inStock ? "В наличии в СПб" : "Под заказ, 3–5 дней"}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {product.shortDescription}
            </p>

            <div className="mt-5">
              <ProductPurchasePanel product={product} />
            </div>

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {product.highlights.slice(0, 4).map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-xs leading-relaxed text-white/75"
                >
                  <Check className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={3} />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div id="reviews" className="mt-14">
          <ProductTabs product={product} />
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="Похожие товары"
            title="С этим часто смотрят"
            description="Подобрали варианты из той же категории — сравните характеристики и цены."
            href={`/catalog?category=${category.slug}`}
            linkLabel="Вся категория"
          />
          <div className="mt-7">
            <ProductGrid products={similar} priorityCount={0} />
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
    </div>
  );
}
