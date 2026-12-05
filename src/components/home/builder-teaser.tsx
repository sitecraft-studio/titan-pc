import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Gauge, Sparkles, Wand2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { builderPresets, builderSteps } from "@/data/builder";
import { getProductById } from "@/data/products";
import { analyzeBuild } from "@/lib/compatibility";
import { formatPrice } from "@/lib/utils";

const summarySlots = ["cpu", "motherboard", "gpu", "ram"] as const;

export function BuilderTeaser() {
  const preset = builderPresets[1];
  const analysis = analyzeBuild(preset.selection);
  const summary = summarySlots
    .map((slot) => {
      const step = builderSteps.find((item) => item.id === slot);
      const product = getProductById(preset.selection[slot]);
      return step && product ? { step, product } : null;
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="section relative">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-surface/50 sm:rounded-[2.5rem]">
            <div className="pointer-events-none absolute inset-0 bg-grid-lines bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_75%)]" />
            <div className="pointer-events-none absolute -left-24 top-0 size-96 rounded-full bg-primary/25 blur-[130px]" />
            <div className="pointer-events-none absolute -right-16 bottom-0 size-80 rounded-full bg-accent/15 blur-[110px]" />

            <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-14 lg:p-14">
              <div>
                <div className="label-eyebrow">
                  <Wand2 className="size-3" />
                  Конфигуратор PLAYZONE
                </div>
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-[2.9rem]">
                  Соберите свой{" "}
                  <span className="text-gradient-blue">TITAN</span> за 5 минут
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                  Выбирайте комплектующие по шагам — мы автоматически проверим сокет,
                  память, длину видеокарты и мощность блока питания.
                </p>

                <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
                  {[
                    { icon: Check, text: "Проверка совместимости" },
                    { icon: Gauge, text: "Расчёт мощности в реальном времени" },
                    { icon: Zap, text: "Готовые пресеты под 1440p и 4K" },
                    { icon: Sparkles, text: "Сборка и тесты в цене" },
                  ].map((feature) => (
                    <div
                      key={feature.text}
                      className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 text-xs text-white/85"
                    >
                      <feature.icon className="size-4 shrink-0 text-accent" />
                      {feature.text}
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button asChild size="lg" className="group">
                    <Link href="/builder">
                      Открыть конфигуратор
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="ghost">
                    <Link href="/catalog?category=ready-pc">Или выбрать готовый</Link>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_50%_50%,rgba(0,85,255,0.3),transparent_70%)] blur-2xl" />
                <div className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-[#0A0A12]/85 p-2 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                    <Image
                      src="/images/products/assembly.webp"
                      alt="Сборка игрового компьютера в мастерской PLAYZONE"
                      fill
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A12] via-[#0A0A12]/30 to-transparent" />
                    <div className="absolute left-3 top-3 rounded-full border border-success/30 bg-[#07130F]/80 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-success backdrop-blur-md">
                      <span className="mr-1.5 inline-block size-1.5 rounded-full bg-success" />
                      Совместимость OK
                    </div>
                  </div>

                  <div className="px-3 pb-3 pt-1">
                    <div className="flex items-center justify-between gap-3 px-1 py-2">
                      <div>
                        <div className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-accent">
                          Пресет · {preset.tag}
                        </div>
                        <div className="font-display text-base font-bold text-white">
                          {preset.name}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[0.6rem] uppercase tracking-wider text-muted">
                          Мощность
                        </div>
                        <div className="text-sm font-bold text-white">
                          ~{analysis.estimatedWattage} Вт
                        </div>
                      </div>
                    </div>

                    <div className="mt-1 divide-y divide-white/[0.06] rounded-xl border border-white/[0.06] bg-white/[0.02]">
                      {summary.map(({ step, product }) => {
                        const Icon = step.icon;
                        return (
                          <div
                            key={step.id}
                            className="flex items-center gap-2.5 px-3 py-2"
                          >
                            <Icon className="size-3.5 shrink-0 text-accent" />
                            <span className="w-10 shrink-0 text-[0.6rem] font-semibold uppercase tracking-wider text-muted">
                              {step.shortTitle}
                            </span>
                            <span className="min-w-0 flex-1 truncate text-xs text-white/85">
                              {product.name}
                            </span>
                            <span className="shrink-0 text-[0.7rem] font-semibold text-white">
                              {formatPrice(product.price)}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3 px-1">
                      <div>
                        <div className="text-[0.6rem] uppercase tracking-wider text-muted">
                          Итого за сборку
                        </div>
                        <div className="font-display text-xl font-bold text-white">
                          {formatPrice(analysis.total)}
                        </div>
                      </div>
                      <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[0.65rem] font-medium text-muted">
                        8 комплектующих
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
