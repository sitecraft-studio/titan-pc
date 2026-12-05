"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ArrowRight, Cpu, ShieldCheck, Sparkles, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { BuilderSteps } from "@/components/builder/builder-steps";
import { BuildSummary } from "@/components/builder/build-summary";
import { PartPicker } from "@/components/builder/part-picker";
import { PresetCards } from "@/components/builder/preset-cards";
import { Button } from "@/components/ui/button";
import { allProducts } from "@/data/products";
import { builderSteps, type BuilderPreset } from "@/data/builder";
import { analyzeBuild } from "@/lib/compatibility";
import { useMounted } from "@/hooks/use-mounted";
import { useBuilderStore } from "@/store/builder";
import { useCartStore } from "@/store/cart";
import { useUIStore } from "@/store/ui";

export function BuilderClient() {
  const mounted = useMounted();
  const selection = useBuilderStore((state) => state.selection);
  const activeStep = useBuilderStore((state) => state.activeStep);
  const setPart = useBuilderStore((state) => state.setPart);
  const clearPart = useBuilderStore((state) => state.clearPart);
  const setActiveStep = useBuilderStore((state) => state.setActiveStep);
  const applyPreset = useBuilderStore((state) => state.applyPreset);
  const reset = useBuilderStore((state) => state.reset);
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUIStore((state) => state.openCart);

  const activeStepData =
    builderSteps.find((step) => step.id === activeStep) ?? builderSteps[0];
  const ActiveStepIcon = activeStepData.icon;

  const analysis = useMemo(() => analyzeBuild(selection), [selection]);

  const products = useMemo(() => {
    const list = allProducts.filter(
      (product) => product.category === activeStepData.category,
    );
    return list.sort((a, b) => {
      const aSelected = selection[activeStepData.id] === a.id ? 0 : 1;
      const bSelected = selection[activeStepData.id] === b.id ? 0 : 1;
      return aSelected - bSelected || a.price - b.price;
    });
  }, [activeStepData.category, activeStepData.id, selection]);

  if (!mounted) {
    return (
      <div className="grid gap-6 lg:grid-cols-[280px_1fr_320px]">
        <div className="h-96 animate-pulse rounded-2xl border border-white/[0.06] bg-surface/50" />
        <div className="h-[520px] animate-pulse rounded-2xl border border-white/[0.06] bg-surface/50" />
        <div className="h-80 animate-pulse rounded-2xl border border-white/[0.06] bg-surface/50" />
      </div>
    );
  }

  const stepIndex = builderSteps.findIndex((step) => step.id === activeStepData.id);

  const handleSelectPart = (productId: string) => {
    const wasSelected = Boolean(selection[activeStepData.id]);
    setPart(activeStepData.id, productId);

    if (!wasSelected) {
      const next = builderSteps.find(
        (step) => step.id !== activeStepData.id && !selection[step.id],
      );
      if (next) setActiveStep(next.id);
    }
  };

  const handlePreset = (preset: BuilderPreset) => {
    applyPreset(preset);
    toast.success("Пресет загружен", {
      description: `${preset.name} — проверьте комплектацию и добавьте в корзину.`,
    });
  };

  const handleAddBuild = () => {
    const ids = Object.values(selection).filter((id): id is string => Boolean(id));
    ids.forEach((id) => addItem(id));
    toast.success("Сборка добавлена в корзину", {
      description: `${ids.length} комплектующих. Сборка и тесты включены.`,
      action: { label: "Открыть", onClick: openCart },
    });
    openCart();
  };

  return (
    <div className="flex flex-col gap-8">
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="label-eyebrow">
              <Sparkles className="size-3" />
              Готовые решения
            </div>
            <h2 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
              Начните с пресета
            </h2>
            <p className="mt-1 text-sm text-muted">
              Загрузите готовую конфигурацию и замените любую деталь под себя.
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              reset();
              toast.success("Сборка очищена");
            }}
          >
            Начать с нуля
          </Button>
        </div>
        <div className="mt-4">
          <PresetCards onApply={handlePreset} />
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr_320px]">
        <aside className="hidden lg:block lg:sticky lg:top-24">
          <BuilderSteps
            selection={selection}
            activeStep={activeStepData.id}
            onSelect={setActiveStep}
            onClear={clearPart}
          />
          <div className="mt-3 rounded-2xl border border-white/[0.07] bg-surface/40 p-4 text-[0.7rem] leading-relaxed text-muted">
            <div className="flex items-center gap-2 font-semibold text-white">
              <ShieldCheck className="size-4 text-accent" />
              Проверка совместимости
            </div>
            <p className="mt-2">
              Автоматически сверяем сокет, тип памяти, форм-фактор, длину видеокарты и
              мощность блока питания.
            </p>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="lg:hidden">
            <BuilderSteps
              selection={selection}
              activeStep={activeStepData.id}
              onSelect={setActiveStep}
              onClear={clearPart}
              variant="horizontal"
            />
          </div>

          <div className="mt-4 rounded-2xl border border-white/[0.07] bg-surface/50 p-4 backdrop-blur-xl sm:p-5 lg:mt-0">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                  <ActiveStepIcon className="size-5" />
                </span>
                <div>
                  <div className="text-2xs font-semibold uppercase tracking-[0.18em] text-muted">
                    Шаг {stepIndex + 1} из {builderSteps.length}
                  </div>
                  <h2 className="mt-1 font-display text-xl font-bold text-white">
                    {activeStepData.title}
                  </h2>
                  <p className="mt-1 text-xs text-muted">{activeStepData.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[0.65rem] text-muted">
                <Cpu className="size-3.5 text-accent" />
                {products.length} вариантов
              </div>
            </div>

            <div className="mt-5">
              <PartPicker
                step={activeStepData}
                products={products}
                selection={selection}
                selectedId={selection[activeStepData.id]}
                onSelect={(product) => handleSelectPart(product.id)}
              />
            </div>
          </div>

          <div className="mt-4 lg:hidden">
            <BuildSummary
              analysis={analysis}
              selection={selection}
              onAdd={handleAddBuild}
              onClearSlot={clearPart}
              onReset={reset}
              onSelectStep={setActiveStep}
            />
          </div>
        </div>

        <aside className="hidden lg:sticky lg:top-24 lg:block">
          <BuildSummary
            analysis={analysis}
            selection={selection}
            onAdd={handleAddBuild}
            onClearSlot={clearPart}
            onReset={reset}
            onSelectStep={setActiveStep}
          />
          <div className="mt-3 rounded-2xl border border-white/[0.07] bg-surface/40 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <Wand2 className="size-4 text-accent" />
              Нужна консультация?
            </div>
            <p className="mt-1.5 text-[0.7rem] leading-relaxed text-muted">
              Инженер поможет подобрать комплектующие под бюджет и задачи.
            </p>
            <Button asChild variant="secondary" size="sm" className="mt-3 w-full">
              <Link href="/#contacts">
                Написать нам
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
