import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/brands";
import { siteConfig } from "@/lib/site";

const services = [
  {
    icon: Truck,
    title: "Доставка",
    accent: "1–3 дня",
    lines: [
      "По Санкт-Петербургу — в день заказа",
      "По России — от 2 дней, страховка включена",
      "Бесплатно при заказе от 100 000 ₽",
    ],
  },
  {
    icon: CreditCard,
    title: "Оплата",
    accent: "0%",
    lines: [
      "Картой, СБП или наличными в шоуруме",
      "Рассрочка 0% до 24 месяцев",
      "Счёт для юридических лиц",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Гарантия",
    accent: "3 года",
    lines: [
      "На сборку и комплектующие",
      "Свой сервисный центр в СПб",
      "Подменные детали на время ремонта",
    ],
  },
];

export function ServiceSection() {
  return (
    <section className="section relative" id="delivery">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Сервис"
            title="Доставка, оплата и гарантия"
            description="Прозрачные условия без мелкого шрифта. Если что-то пойдёт не так — решим сами, без пересылок между сервисами."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={0.06 + index * 0.07}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/25">
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent">
                    <service.icon className="size-5" strokeWidth={1.7} />
                  </span>
                  <span className="font-display text-2xl font-extrabold text-white/[0.12] transition-colors duration-500 group-hover:text-accent/25">
                    {service.accent}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">
                  {service.title}
                </h3>
                <ul className="mt-3 flex flex-col gap-2">
                  {service.lines.map((line) => (
                    <li key={line} className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-accent" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <div className="label-eyebrow">FAQ</div>
              <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Частые вопросы
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                Не нашли ответ? Напишите нам — отвечаем в течение 15 минут в
                рабочее время.
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={siteConfig.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white transition-colors hover:border-accent/30 hover:bg-accent/[0.06]"
                >
                  <MessageCircle className="size-4 text-accent" />
                  Написать в Telegram
                  <ArrowRight className="ml-auto size-4 text-muted" />
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white transition-colors hover:border-accent/30 hover:bg-accent/[0.06]"
                >
                  <Banknote className="size-4 text-accent" />
                  {siteConfig.phone}
                  <ArrowRight className="ml-auto size-4 text-muted" />
                </a>
              </div>

              <div className="mt-6 flex flex-col gap-2 text-[0.7rem] text-muted">
                <span className="flex items-center gap-2">
                  <MapPin className="size-3.5 text-accent" />
                  {siteConfig.address}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="size-3.5 text-accent" />
                  {siteConfig.workingHours}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/[0.07] bg-surface/40 px-5 sm:px-7" id="warranty">
              <Accordion type="single" collapsible defaultValue="item-0">
                {faqs.map((faq, index) => (
                  <AccordionItem key={faq.question} value={`item-${index}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
