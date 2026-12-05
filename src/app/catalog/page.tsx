import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogClient } from "@/components/catalog/catalog-client";
import { CatalogView } from "@/components/catalog/catalog-view";
import { allProducts, getPriceBounds } from "@/data/products";
import { getCatalogPageData } from "@/lib/catalog";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Каталог игровых компьютеров и комплектующих",
  description:
    "Готовые игровые ПК TITAN, видеокарты, процессоры, материнские платы, память, SSD, блоки питания, корпуса, охлаждение, мониторы и периферия. Доставка по Санкт-Петербургу и России.",
  alternates: {
    canonical: absoluteUrl("/catalog"),
  },
  openGraph: {
    title: `Каталог — ${siteConfig.legalName}`,
    description:
      "40 позиций: готовые сборки TITAN и комплектующие для апгрейда. Гарантия 3 года и сборка в СПб.",
    url: absoluteUrl("/catalog"),
  },
};

export default function CatalogPage() {
  const defaultData = getCatalogPageData(allProducts, {}, "");
  const bounds = getPriceBounds();

  return (
    <div className="relative overflow-hidden pb-20 pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-hero-glow opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-grid-lines bg-grid opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute -left-40 top-20 size-[420px] rounded-full bg-primary/15 blur-[140px]" />

      <div className="container relative">
        <Suspense fallback={<CatalogView data={defaultData} bounds={bounds} />}>
          <CatalogClient />
        </Suspense>
      </div>
    </div>
  );
}
