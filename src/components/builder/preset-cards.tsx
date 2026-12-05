"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { builderPresets, type BuilderPreset } from "@/data/builder";
import { getProductById } from "@/data/products";
import { analyzeBuild } from "@/lib/compatibility";
import { formatPrice } from "@/lib/utils";

interface PresetCardsProps {
  onApply: (preset: BuilderPreset) => void;
}

export function PresetCards({ onApply }: PresetCardsProps) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {builderPresets.map((preset) => {
        const analysis = analyzeBuild(preset.selection);
        const cpu = getProductById(preset.selection.cpu);
        const gpu = getProductById(preset.selection.gpu);

        return (
          <div
            key={preset.id}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/50 p-4 transition-all duration-300 hover:border-accent/25"
          >
            <div className="pointer-events-none absolute -right-10 -top-12 size-32 rounded-full bg-accent/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-2xs font-semibold uppercase tracking-[0.16em] text-accent">
                <Sparkles className="size-3" />
                Пресет
              </span>
              <Badge variant="outline">{preset.tag}</Badge>
            </div>
            <h3 className="mt-2 font-display text-lg font-bold text-white">
              {preset.name}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">{preset.description}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {cpu && (
                <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 text-[0.62rem] text-white/65">
                  {cpu.name.split("|")[0].trim()}
                </span>
              )}
              {gpu && (
                <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 text-[0.62rem] text-white/65">
                  {gpu.name.split("|")[0].trim()}
                </span>
              )}
            </div>

            <div className="mt-auto flex items-center justify-between gap-2 pt-4">
              <div>
                <div className="text-[0.6rem] uppercase tracking-wider text-muted">
                  Стоимость
                </div>
                <div className="text-sm font-bold text-white">
                  {formatPrice(analysis.total)}
                </div>
              </div>
              <Button type="button" size="sm" variant="secondary" onClick={() => onApply(preset)}>
                Загрузить
                <ArrowRight className="size-3.5" />
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
