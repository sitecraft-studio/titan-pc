"use client";

import Image from "next/image";
import { AlertTriangle, Check, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getPartIssues } from "@/lib/compatibility";
import { cn, formatPrice } from "@/lib/utils";
import type { BuilderStep } from "@/data/builder";
import type { Product } from "@/lib/product-types";
import type { BuilderSelection } from "@/store/builder";

interface PartPickerProps {
  step: BuilderStep;
  products: Product[];
  selection: BuilderSelection;
  selectedId?: string;
  onSelect: (product: Product) => void;
}

function getKeySpecs(product: Product) {
  const values = [
    product.socket,
    product.memoryType,
    product.formFactor,
    product.lengthMm ? `${product.lengthMm} мм` : null,
    product.wattage ? `${product.wattage} Вт` : null,
    product.capacityGb ? `${product.capacityGb} ГБ` : null,
    product.speedMhz ? `${product.speedMhz} МГц` : null,
    product.maxTdp ? `до ${product.maxTdp} Вт` : null,
    product.supportedSockets?.length ? product.supportedSockets.join(" / ") : null,
    product.supportedFormFactors?.length
      ? product.supportedFormFactors.join(" / ")
      : null,
  ].filter((value): value is string => Boolean(value));

  return values.length ? values.slice(0, 3) : product.specs.slice(0, 2).map((spec) => spec.value);
}

export function PartPicker({
  step,
  products,
  selection,
  selectedId,
  onSelect,
}: PartPickerProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {products.map((product) => {
        const issues = getPartIssues(product, selection);
        const error = issues.find((issue) => issue.severity === "error");
        const warning = issues.find((issue) => issue.severity === "warning");
        const selected = selectedId === product.id;
        const specs = getKeySpecs(product);

        return (
          <button
            key={product.id}
            type="button"
            onClick={() => onSelect(product)}
            aria-pressed={selected}
            className={cn(
              "group flex flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300",
              selected
                ? "border-accent/60 bg-accent/[0.06] shadow-glow-sm"
                : "border-white/[0.07] bg-surface/50 hover:-translate-y-0.5 hover:border-white/[0.16]",
            )}
          >
            <span className="relative block aspect-[16/9] w-full overflow-hidden bg-[#0C0C14]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0C0C14]/80 to-transparent" />
              <span className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
                {selected && (
                  <Badge variant="accent">
                    <Check className="size-3" strokeWidth={3} />
                    В сборке
                  </Badge>
                )}
                {!selected && error && <Badge variant="danger">Несовместимо</Badge>}
                {!selected && !error && warning && <Badge variant="outline">Проверьте</Badge>}
              </span>
              <span className="absolute bottom-2.5 right-2.5 rounded-lg border border-white/10 bg-[#0A0A0F]/75 px-2 py-1 text-[0.65rem] font-semibold text-white backdrop-blur-md">
                {formatPrice(product.price)}
              </span>
            </span>

            <span className="flex flex-1 flex-col p-3.5">
              <span className="text-2xs font-semibold uppercase tracking-[0.14em] text-muted">
                {product.brand}
              </span>
              <span className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-white">
                {product.name}
              </span>
              <span className="mt-2 flex flex-wrap gap-1.5">
                {specs.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 text-[0.62rem] text-white/65"
                  >
                    {spec}
                  </span>
                ))}
              </span>

              {issues.length > 0 && (
                <span
                  className={cn(
                    "mt-2.5 flex items-start gap-1.5 rounded-lg px-2 py-1.5 text-[0.65rem] leading-snug",
                    error
                      ? "bg-danger/10 text-danger"
                      : "bg-[#FFB020]/10 text-[#FFB020]",
                  )}
                >
                  {error ? (
                    <AlertTriangle className="mt-0.5 size-3 shrink-0" />
                  ) : (
                    <Info className="mt-0.5 size-3 shrink-0" />
                  )}
                  <span className="line-clamp-2">{error?.title ?? warning?.title}</span>
                </span>
              )}

              <span
                className={cn(
                  "mt-auto flex items-center justify-between gap-2 pt-3 text-xs font-semibold",
                  selected ? "text-accent" : "text-white/70",
                )}
              >
                {selected ? (
                  <>
                    <span className="flex items-center gap-1.5">
                      <Check className="size-3.5" strokeWidth={3} />
                      Выбрано
                    </span>
                    <span>Заменить</span>
                  </>
                ) : (
                  <>
                    <span>Добавить в сборку</span>
                    <span className="text-accent transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </>
                )}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
