import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { siteConfig } from "@/lib/site";

export function ContactCta() {
  return (
    <section className="section relative" id="contacts">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.1] sm:rounded-[2.5rem]">
            <Image
              src="/images/products/pc-elite.webp"
              alt="Игровой компьютер TITAN Elite"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#05050A] via-[#05050A]/85 to-[#05050A]/40" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(0,163,255,0.18),transparent_50%)]" />
            <div className="pointer-events-none absolute inset-0 bg-grid-lines bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_20%_50%,black,transparent_70%)]" />

            <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-14">
              <div>
                <div className="label-eyebrow">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-success" />
                  </span>
                  Шоурум открыт · {siteConfig.workingHours}
                </div>
                <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-4xl lg:text-[3rem]">
                  Готовы собрать ПК
                  <br />
                  <span className="text-gradient-blue">мечты?</span>
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                  Приходите в шоурум на Лиговском, позвоните или напишите в
                  Telegram. Подберём конфигурацию под бюджет и задачи — бесплатно.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <a href={siteConfig.phoneHref}>
                      <Phone className="size-4" />
                      {siteConfig.phone}
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="size-4 text-accent" />
                      Telegram
                    </a>
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                {[
                  {
                    icon: MapPin,
                    label: "Шоурум",
                    value: siteConfig.address,
                  },
                  {
                    icon: Clock,
                    label: "Режим работы",
                    value: siteConfig.workingHours,
                  },
                  {
                    icon: Mail,
                    label: "Почта",
                    value: siteConfig.email,
                    href: `mailto:${siteConfig.email}`,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-2xl border border-white/[0.1] bg-[#0A0A0F]/60 p-4 backdrop-blur-xl"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-accent">
                      <item.icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted">
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-0.5 block truncate text-sm font-medium text-white transition-colors hover:text-accent"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="mt-0.5 text-sm font-medium leading-snug text-white">
                          {item.value}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                <Link
                  href="/#delivery"
                  className="group mt-1 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-xs font-medium text-muted transition-colors hover:border-accent/30 hover:text-white"
                >
                  Как добраться и условия доставки
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
