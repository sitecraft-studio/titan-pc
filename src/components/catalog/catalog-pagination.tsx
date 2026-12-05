import Link from "next/link";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { buildCatalogHref } from "@/lib/catalog";
import { cn } from "@/lib/utils";

interface CatalogPaginationProps {
  currentPage: number;
  totalPages: number;
  params: Record<string, string | string[] | undefined>;
}

function getPageItems(currentPage: number, totalPages: number) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, totalPages, currentPage]);
  if (currentPage <= 3) {
    [2, 3, 4].forEach((page) => pages.add(page));
  } else if (currentPage >= totalPages - 2) {
    [totalPages - 3, totalPages - 2, totalPages - 1].forEach((page) => pages.add(page));
  } else {
    [currentPage - 1, currentPage + 1].forEach((page) => pages.add(page));
  }

  const sorted = Array.from(pages)
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  const items: (number | "ellipsis")[] = [];
  sorted.forEach((page, index) => {
    const previous = sorted[index - 1];
    if (previous && page - previous > 1) items.push("ellipsis");
    items.push(page);
  });

  return items;
}

export function CatalogPagination({
  currentPage,
  totalPages,
  params,
}: CatalogPaginationProps) {
  if (totalPages <= 1) return null;

  const items = getPageItems(currentPage, totalPages);
  const baseClass =
    "grid h-10 min-w-10 place-items-center rounded-xl border px-2 text-sm font-semibold transition-colors";

  return (
    <nav
      aria-label="Пагинация каталога"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {currentPage > 1 ? (
        <Link
          href={buildCatalogHref(params, currentPage - 1)}
          className={cn(
            baseClass,
            "border-white/10 bg-white/[0.03] text-white hover:border-accent/40 hover:text-accent",
          )}
          aria-label="Предыдущая страница"
        >
          <ChevronLeft className="size-4" />
        </Link>
      ) : (
        <span
          className={cn(baseClass, "border-white/[0.05] text-white/20")}
          aria-disabled="true"
        >
          <ChevronLeft className="size-4" />
        </span>
      )}

      {items.map((item, index) =>
        item === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            className="grid size-10 place-items-center text-muted"
          >
            <MoreHorizontal className="size-4" />
          </span>
        ) : item === currentPage ? (
          <span
            key={item}
            aria-current="page"
            className={cn(
              baseClass,
              "border-accent/50 bg-accent/15 text-accent shadow-glow-sm",
            )}
          >
            {item}
          </span>
        ) : (
          <Link
            key={item}
            href={buildCatalogHref(params, item)}
            className={cn(
              baseClass,
              "border-white/10 bg-white/[0.03] text-white/75 hover:border-accent/40 hover:text-accent",
            )}
            aria-label={`Страница ${item}`}
          >
            {item}
          </Link>
        ),
      )}

      {currentPage < totalPages ? (
        <Link
          href={buildCatalogHref(params, currentPage + 1)}
          className={cn(
            baseClass,
            "border-white/10 bg-white/[0.03] text-white hover:border-accent/40 hover:text-accent",
          )}
          aria-label="Следующая страница"
        >
          <ChevronRight className="size-4" />
        </Link>
      ) : (
        <span
          className={cn(baseClass, "border-white/[0.05] text-white/20")}
          aria-disabled="true"
        >
          <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  );
}
