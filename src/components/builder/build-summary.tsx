"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  RotateCcw,
  ShoppingBag,
  Trash2,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { builderSteps, type BuilderSlot } from "@/data/builder";
import { getProductById } from "@/data/products";
import type { BuildAnalysis } from "@/lib/compatibility";
import { cn, formatPrice } from "@/lib/utils";
import type { BuilderSelection } from "@/store/builder";

interface BuildSummaryProps {
  analysis: BuildAnalysis;
  selection: BuilderSelection;
  onAdd: () => void;
  onClearSlot: (slot: BuilderSlot) => void;
  onReset: () => void;
  onSelectStep: (slot: BuilderSlot) => void;
}

export function BuildSummary({
  analysis,
  selection,
  onAdd,
  onClearSlot,
  onReset,
  onSelectStep,
}: BuildSummaryProps) {
  const selectedSlots = builderSteps.filter((step) => selection[step.id]);
  const wattagePercent = analysis.recommendedPsu
    ? Math.min(Math.round((analysis.estimatedWattage / analysis.recommendedPsu) * 100), 100)
    : 0;

  return (
    <div className="rounded-2xl border border-white/[0.07] bg-surface/60 p-4 backdrop-blur-xl sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-base font-bold text-white">Ваша сборка</h2>
        {analysis.selectedCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1 text-[0.65rem] text-muted transition-colors hover:text-danger"
          >
            <RotateCcw className="size-3" />
            Сбросить
          </button>
        )}
      </div>

      {analysis.selectedCount === 0 ? (
        <div className="mt-4 flex flex-col items-center rounded-xl border border-dashed border-white/10 px-4 py-8 text-center">
          <span className="grid size-11 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03]">
            <ShoppingBag className="size-5 text-muted" />
          </span>
          <p className="mt-3 text-sm font-semibold text-white">Пока пусто</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Начните с процессора или загрузите готовый пресет выше.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-3 flex flex-col gap-1.5">
            {selectedSlots.map((step) => {
              const product = getProductById(selection[step.id]!);
              if (!product) return null;
              return (
                <div
                  key={step.id}
                  className="group flex items-center gap-2.5 rounded-lg px-1 py-1 transition-colors hover:bg-white/[0.03]"
                >
                  <span className="relative size-9 shrink-0 overflow-hidden rounded-md border border-white/[0.06] bg-[#0C0C14]">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectStep(step.id)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <span className="block truncate text-[0.7rem] font-medium text-white/85">
                      {product.name}
                    </span>
                    <span className="block text-[0.6rem] text-muted">{step.title}</span>
                  </button>
                  <span className="shrink-0 text-[0.65rem] font-semibold text-white/70">
                    {formatPrice(product.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onClearSlot(step.id)}
                    aria-label={`Убрать ${step.title}`}
                    className="rounded p-1 text-muted opacity-0 transition-all hover:bg-danger/10 hover:text-danger group-hover:opacity-100"
                  >
                    <Trash2 className="size-3" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
            <div className="flex items-center justify-between text-[0.68rem]">
              <span className="flex items-center gap-1.5 text-muted">
                <Zap className="size-3.5 text-accent" />
                Потребление
              </span>
              <span className="font-semibold text-white">
                ~{analysis.estimatedWattage} Вт
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-500",
                  analysis.isCompatible
                    ? "bg-gradient-to-r from-primary to-accent"
                    : "bg-danger",
                )}
                style={{ width: `${wattagePercent}%` }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[0.6rem] text-muted">
              <span>Рекомендуемый БП</span>
              <span>от {analysis.recommendedPsu} Вт</span>
            </div>
          </div>
        </>
      )}

      {analysis.issues.length > 0 && (
        <div className="mt-3 flex flex-col gap-2">
          {analysis.issues.map((issue) => (
            <div
              key={issue.id}
              className={cn(
                "flex items-start gap-2 rounded-xl border px-2.5 py-2 text-[0.65rem] leading-relaxed",
                issue.severity === "error"
                  ? "border-danger/20 bg-danger/[0.07] text-danger"
                  : "border-[#FFB020]/20 bg-[#FFB020]/[0.07] text-[#FFB020]",
              )}
            >
              {issue.severity === "error" ? (
                <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
              ) : (
                <Info className="mt-0.5 size-3.5 shrink-0" />
              )}
              <span>
                <span className="block font-semibold">{issue.title}</span>
                {issue.message}
              </span>
            </div>
          ))}
        </div>
      )}

      {analysis.selectedCount > 0 && analysis.issues.length === 0 && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-success/20 bg-success/[0.07] px-2.5 py-2 text-[0.65rem] text-success">
          <CheckCircle2 className="size-3.5 shrink-0" />
          Совместимость проверена — можно собирать
        </div>
      )}

      {analysis.missingSlots.length > 0 && analysis.selectedCount > 0 && (
        <p className="mt-3 text-[0.65rem] leading-relaxed text-muted">
          Осталось выбрать:{" "}
          {analysis.missingSlots
            .map((slot) => builderSteps.find((step) => step.id === slot)?.title)
            .filter(Boolean)
            .join(", ")}
          .
        </p>
      )}

      <div className="mt-4 flex items-baseline justify-between border-t border-white/[0.07] pt-3">
        <span className="text-sm font-semibold text-white">Итого</span>
        <span className="font-display text-xl font-bold text-white">
          {formatPrice(analysis.total)}
        </span>
      </div>
      <p className="mt-1 text-[0.6rem] text-muted">
        Сборка, кабель-менеджмент и 48-часовой тест — включены
      </p>

      <Button
        type="button"
        size="lg"
        className="mt-4 w-full"
        onClick={onAdd}
        disabled={analysis.selectedCount === 0 || !analysis.isCompatible}
      >
        <ShoppingBag className="size-4" />
        Добавить сборку в корзину
      </Button>

      {!analysis.isCompatible && analysis.selectedCount > 0 && (
        <p className="mt-2 text-center text-[0.65rem] text-danger">
          Исправьте несовместимости, чтобы продолжить
        </p>
      )}

      <p className="mt-3 text-center text-[0.6rem] leading-relaxed text-muted">
        Не хватает деталей?{" "}
        <Link href="/catalog" className="text-accent hover:underline">
          Посмотрите каталог
        </Link>
      </p>
    </div>
  );
}
