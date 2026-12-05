import type { Product } from "@/lib/product-types";
import type { CategorySlug } from "@/lib/categories";
import { isCategorySlug } from "@/lib/categories";

export const CATALOG_PAGE_SIZE = 12;

export type CatalogSort = "popular" | "price-asc" | "price-desc" | "rating" | "new";

export const catalogSortOptions: { value: CatalogSort; label: string }[] = [
  { value: "popular", label: "Популярные" },
  { value: "price-asc", label: "Сначала дешевле" },
  { value: "price-desc", label: "Сначала дороже" },
  { value: "rating", label: "По рейтингу" },
  { value: "new", label: "Новинки" },
];

export interface CatalogQuery {
  category: CategorySlug | null;
  q: string;
  brands: string[];
  min: number | null;
  max: number | null;
  inStock: boolean;
  specs: Record<string, string[]>;
  sort: CatalogSort;
  page: number;
}

export type RawParams = Record<string, string | string[] | undefined>;

export function getParamValue(params: RawParams, key: string) {
  const value = params[key];
  return Array.isArray(value) ? value[0] : value;
}

export function parseList(value: string | null | undefined) {
  return value ? value.split(",").filter(Boolean) : [];
}

export function parseCatalogQuery(params: RawParams): CatalogQuery {
  const categoryParam = getParamValue(params, "category");
  const sortParam = getParamValue(params, "sort");
  const min = Number(getParamValue(params, "min"));
  const max = Number(getParamValue(params, "max"));
  const page = Number(getParamValue(params, "page"));

  const specs: Record<string, string[]> = {};
  for (const key of ["socket", "memory", "form", "length", "capacity", "wattage"]) {
    const values = parseList(getParamValue(params, key));
    if (values.length) specs[key] = values;
  }

  const sort = catalogSortOptions.some((option) => option.value === sortParam)
    ? (sortParam as CatalogSort)
    : "popular";

  return {
    category: isCategorySlug(categoryParam) ? categoryParam : null,
    q: (getParamValue(params, "q") ?? "").trim(),
    brands: parseList(getParamValue(params, "brands")),
    min: Number.isFinite(min) && min > 0 ? min : null,
    max: Number.isFinite(max) && max > 0 ? max : null,
    inStock: getParamValue(params, "stock") === "1",
    specs,
    sort,
    page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1,
  };
}

function matchesSpecs(product: Product, specs: Record<string, string[]>) {
  if (specs.socket?.length) {
    const values = [product.socket, ...(product.supportedSockets ?? [])];
    if (!values.some((value) => value && specs.socket.includes(value))) return false;
  }

  if (specs.memory?.length) {
    if (!product.memoryType || !specs.memory.includes(product.memoryType)) return false;
  }

  if (specs.form?.length) {
    const values = [product.formFactor, ...(product.supportedFormFactors ?? [])];
    if (!values.some((value) => value && specs.form.includes(value))) return false;
  }

  if (specs.length?.length) {
    if (!product.lengthMm) return false;
    const limits = specs.length.map(Number).filter((value) => Number.isFinite(value));
    if (limits.length && !limits.some((limit) => product.lengthMm! <= limit)) return false;
  }

  if (specs.capacity?.length) {
    if (!product.capacityGb) return false;
    const limits = specs.capacity.map(Number).filter((value) => Number.isFinite(value));
    if (limits.length && !limits.some((limit) => product.capacityGb! >= limit)) return false;
  }

  if (specs.wattage?.length) {
    if (!product.wattage) return false;
    const limits = specs.wattage.map(Number).filter((value) => Number.isFinite(value));
    if (limits.length && !limits.some((limit) => product.wattage! >= limit)) return false;
  }

  return true;
}

export function filterCatalog(products: Product[], query: CatalogQuery) {
  const normalizedQuery = query.q.toLowerCase();

  return products.filter((product) => {
    if (query.category && product.category !== query.category) return false;
    if (query.brands.length && !query.brands.includes(product.brand)) return false;
    if (query.inStock && !product.inStock) return false;
    if (query.min !== null && product.price < query.min) return false;
    if (query.max !== null && product.price > query.max) return false;

    if (normalizedQuery) {
      const haystack =
        `${product.name} ${product.brand} ${product.shortDescription} ${product.description}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }

    return matchesSpecs(product, query.specs);
  });
}

export function sortCatalog(products: Product[], sort: CatalogSort) {
  const list = [...products];

  switch (sort) {
    case "price-asc":
      return list.sort((a, b) => a.price - b.price);
    case "price-desc":
      return list.sort((a, b) => b.price - a.price);
    case "rating":
      return list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "new":
      return list.sort(
        (a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.rating - a.rating,
      );
    case "popular":
    default:
      return list.sort(
        (a, b) =>
          Number(Boolean(b.isHit)) - Number(Boolean(a.isHit)) ||
          b.reviewCount - a.reviewCount ||
          b.rating - a.rating,
      );
  }
}

export function paginateCatalog(products: Product[], page: number) {
  const totalPages = Math.max(1, Math.ceil(products.length / CATALOG_PAGE_SIZE));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const start = (currentPage - 1) * CATALOG_PAGE_SIZE;

  return {
    items: products.slice(start, start + CATALOG_PAGE_SIZE),
    currentPage,
    totalPages,
    start,
    end: Math.min(start + CATALOG_PAGE_SIZE, products.length),
  };
}

export interface CatalogPageData {
  query: CatalogQuery;
  params: RawParams;
  queryString: string;
  filtered: Product[];
  items: Product[];
  currentPage: number;
  totalPages: number;
  start: number;
  end: number;
}

export function getCatalogPageData(
  products: Product[],
  params: RawParams,
  queryString = "",
): CatalogPageData {
  const query = parseCatalogQuery(params);
  const filtered = sortCatalog(filterCatalog(products, query), query.sort);
  const { items, currentPage, totalPages, start, end } = paginateCatalog(
    filtered,
    query.page,
  );

  return {
    query,
    params,
    queryString,
    filtered,
    items,
    currentPage,
    totalPages,
    start,
    end,
  };
}

export function buildCatalogHref(
  params: Record<string, string | string[] | undefined>,
  page: number,
) {
  const next = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (key === "page") return;
    if (Array.isArray(value)) {
      if (value[0]) next.set(key, value[0]);
    } else if (value) {
      next.set(key, value);
    }
  });
  if (page > 1) next.set("page", String(page));
  const query = next.toString();
  return query ? `/catalog?${query}` : "/catalog";
}
