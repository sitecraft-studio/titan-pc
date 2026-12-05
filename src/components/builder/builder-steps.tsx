"use client";

import { Check, ChevronRight, X } from "lucide-react";
import { builderSteps, type BuilderSlot } from "@/data/builder";
import { getProductById } from "@/data/products";
import { cn, formatPrice } from "@/lib/utils";
import type { BuilderSelection } from "@/store/builder";

interface BuilderStepsProps {
  selection: BuilderSelection;
  activeStep: BuilderSlot;
  onSelect: (slot: BuilderSlot) => void;
  onClear: (slot: BuilderSlot) => void;
  variant?: "vertical" | "horizontal";
}

export function BuilderSteps({
  selection,
  activeStep,
  onSelect,
  onClear,
  variant = "vertical",
}: BuilderStepsProps) {
  const selectedCount = builderSteps.filter((step) => selection[step.id]).length;
  const progress = Math.round((selectedCount / builderSteps.length) * 100);

  if (variant === "horizontal") {
    return (
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {builderSteps.map((step, index) => {
          const product = selection[step.id] ? getProductById(selection[step.id]!) : undefined;
          const active = activeStep === step.id;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onSelect(step.id)}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                active
                  ? "border-accent/50 bg-accent/15 text-accent"
                  : product
                    ? "border-success/25 bg-success/10 text-success"
                    : "border-white/10 bg-white/[0.03] text-white/70",
              )}
            >
              <span
                className={cn(
                  "grid size-5 place-items-center rounded-full text-[0.6rem] font-bold",
                  active
                    ? "bg-accent text-[#04121F]"
                    : product
                      ? "bg-success/20 text-success"
                      : "bg-white/[0.07] text-muted",
                )}
              >
                {product ? <Check className="size-3" strokeWidth={3} /> : index + 1}
              </span>
              {step.shortTitle}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/[0.07] bg-surface/60 p-4 backdrop-blur-xl">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-white">Конфигурация</span>
        <span className="text-muted">
          {selectedCount} / {builderSteps.length}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 flex flex-col gap-1">
        {builderSteps.map((step, index) => {
          const product = selection[step.id] ? getProductById(selection[step.id]!) : undefined;
          const active = activeStep === step.id;
          const Icon = step.icon;

          return (
            <div
              key={step.id}
              className={cn(
                "group relative flex items-center gap-2 rounded-xl border px-2 py-2 transition-colors",
                active
                  ? "border-accent/30 bg-accent/[0.08]"
                  : "border-transparent hover:bg-white/[0.04]",
              )}
            >
              <button
                type="button"
                onClick={() => onSelect(step.id)}
                className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
              >
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-lg border text-[0.65rem] font-bold",
                    active
                      ? "border-accent/30 bg-accent/15 text-accent"
                      : product
                        ? "border-success/25 bg-success/10 text-success"
                        : "border-white/10 bg-white/[0.03] text-muted",
                  )}
                >
                  {product ? <Check className="size-3.5" strokeWidth={3} /> : <Icon className="size-3.5" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block truncate text-xs font-semibold",
                      active ? "text-white" : "text-white/80",
                    )}
                  >
                    {step.title}
                  </span>
                  <span className="block truncate text-[0.65rem] text-muted">
                    {product ? product.name : `Шаг ${index + 1}`}
                  </span>
                </span>
              </button>

              {product ? (
                <div className="flex shrink-0 items-center gap-1">
                  <span className="text-[0.65rem] font-semibold text-white/70">
                    {formatPrice(product.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onClear(step.id)}
                    aria-label={`Убрать ${product.name}`}
                    className="rounded p-1 text-muted opacity-0 transition-all hover:bg-danger/10 hover:text-danger group-hover:opacity-100"
                  >
                    <X className="size-3" />
                  </button>
                </div>
              ) : (
                <ChevronRight className="size-3.5 shrink-0 text-white/20" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
