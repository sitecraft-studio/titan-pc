"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { CatalogView } from "@/components/catalog/catalog-view";
import { allProducts, getPriceBounds } from "@/data/products";
import { getCatalogPageData } from "@/lib/catalog";

export function CatalogClient() {
  const searchParams = useSearchParams();
  const queryString = searchParams.toString();

  const data = useMemo(() => {
    const params = Object.fromEntries(searchParams.entries());
    return getCatalogPageData(allProducts, params, queryString);
  }, [searchParams, queryString]);

  const bounds = useMemo(() => getPriceBounds(), []);

  return <CatalogView data={data} bounds={bounds} />;
}
