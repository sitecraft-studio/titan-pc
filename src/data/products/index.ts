import { readyPcProducts } from "./ready-pcs";
import { componentProducts } from "./components";
import { peripheralProducts } from "./peripherals";
import type { Product } from "@/lib/product-types";
import type { CategorySlug } from "@/lib/categories";
import { categories } from "@/lib/categories";

export const allProducts: Product[] = [
  ...readyPcProducts,
  ...componentProducts,
  ...peripheralProducts,
];

export const productMap = new Map(allProducts.map((product) => [product.id, product]));
export const productSlugMap = new Map(allProducts.map((product) => [product.slug, product]));

export function getProductBySlug(slug: string) {
  return productSlugMap.get(slug);
}

export function getProductById(id: string) {
  return productMap.get(id);
}

export function getProductsByCategory(category: CategorySlug) {
  return allProducts.filter((product) => product.category === category);
}

export function getHitProducts() {
  return allProducts.filter((product) => product.isHit);
}

export function getNewProducts() {
  return allProducts.filter((product) => product.isNew);
}

export function getSimilarProducts(product: Product, limit = 4) {
  const sameCategory = allProducts.filter(
    (item) => item.category === product.category && item.id !== product.id,
  );

  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

  const rest = allProducts.filter(
    (item) => item.category !== product.category && item.id !== product.id,
  );

  return [...sameCategory, ...rest].slice(0, limit);
}

export function getCategoryCounts() {
  return Object.fromEntries(
    categories.map((category) => [
      category.slug,
      allProducts.filter((product) => product.category === category.slug).length,
    ]),
  ) as Record<CategorySlug, number>;
}

export function getPriceBounds() {
  const prices = allProducts.map((product) => product.price);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}

export function getAllBrands() {
  return Array.from(new Set(allProducts.map((product) => product.brand))).sort((a, b) =>
    a.localeCompare(b, "ru"),
  );
}

export function getBrandsByCategory(category?: CategorySlug) {
  const list = category
    ? allProducts.filter((product) => product.category === category)
    : allProducts;
  return Array.from(new Set(list.map((product) => product.brand))).sort((a, b) =>
    a.localeCompare(b, "ru"),
  );
}

export function searchProducts(query: string, limit = 8) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  return allProducts
    .map((product) => {
      const haystack = `${product.name} ${product.brand} ${product.shortDescription}`.toLowerCase();
      const index = haystack.indexOf(normalized);
      return { product, index };
    })
    .filter(({ index }) => index !== -1)
    .sort((a, b) => a.index - b.index)
    .slice(0, limit)
    .map(({ product }) => product);
}

export function getMinCategoryPrice(category: CategorySlug) {
  const products = getProductsByCategory(category);
  if (!products.length) return 0;
  return Math.min(...products.map((product) => product.price));
}

export const buildService = {
  id: "service-build",
  name: "Сборка и тестирование PLAYZONE",
  description: "Профессиональная сборка, кабель-менеджмент и 48-часовой стресс-тест.",
  price: 4_990,
  image: "/images/products/assembly.webp",
} as const;
