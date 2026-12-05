import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Youtube,
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { footerNav, siteConfig } from "@/lib/site";

const socials = [
  { label: "TG", href: siteConfig.telegram, icon: Send },
  { label: "VK", href: siteConfig.vk, icon: null },
  { label: "YT", href: "https://youtube.com/@playzonespb", icon: Youtube },
];

const payments = ["МИР", "Visa", "Mastercard", "СБП", "Рассрочка 0%"];

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/[0.08] bg-[#07070C]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <div className="container relative">
        <div className="grid gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Игровые компьютеры и комплектующие с характером. Собираем в
              Санкт-Петербурге, доставляем по всей России.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid size-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-xs font-bold text-white/70 transition-all hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
                >
                  {social.icon ? <social.icon className="size-4" /> : social.label}
                </a>
              ))}
            </div>

            <div className="mt-8 max-w-sm">
              <div className="text-2xs font-semibold uppercase tracking-[0.2em] text-white">
                Промокод на первый заказ
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Подпишитесь на письма — пришлём −10% и подборки сборок.
              </p>
              <div className="mt-3">
                <NewsletterForm />
              </div>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-5 lg:pl-6">
            <div>
              <h3 className="text-2xs font-semibold uppercase tracking-[0.2em] text-white">
                Каталог
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {footerNav.catalog.map((item) => (
                  <li key={item.title}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-white"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xs font-semibold uppercase tracking-[0.2em] text-white">
                Помощь
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {footerNav.help.map((item) => (
                  <li key={item.title}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-white"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xs font-semibold uppercase tracking-[0.2em] text-white">
                Компания
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {footerNav.company.map((item) => (
                  <li key={item.title}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted transition-colors hover:text-white"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-2xs font-semibold uppercase tracking-[0.2em] text-white">
              Контакты
            </h3>
            <ul className="mt-4 flex flex-col gap-3.5 text-sm">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-2.5 font-display text-lg font-bold text-white transition-colors hover:text-accent"
                >
                  <Phone className="size-4 text-accent" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2.5 text-muted transition-colors hover:text-white"
                >
                  <Mail className="size-4 shrink-0 text-accent" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-muted">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                {siteConfig.address}
              </li>
              <li className="flex items-center gap-2.5 text-muted">
                <Clock className="size-4 shrink-0 text-accent" />
                {siteConfig.workingHours}
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2.5 text-xs text-muted">
              <ShieldCheck className="size-4 shrink-0 text-success" />
              Гарантия 3 года и сервис в СПб
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/[0.07] py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-5">
            <span>© 2026 {siteConfig.legalName}. Все права защищены.</span>
            <Link href="/#privacy" className="transition-colors hover:text-white">
              Политика конфиденциальности
            </Link>
            <Link href="/#offer" className="transition-colors hover:text-white">
              Публичная оферта
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {payments.map((payment) => (
              <span
                key={payment}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[0.6rem] font-semibold text-white/60"
              >
                {payment}
              </span>
            ))}
          </div>
        </div>

        <div className="relative select-none overflow-hidden pb-2" aria-hidden>
          <div className="bg-gradient-to-b from-white/[0.06] to-transparent bg-clip-text text-center font-display text-[18vw] font-extrabold leading-[0.8] tracking-tighter text-transparent">
            PLAYZONE
          </div>
        </div>
      </div>
    </footer>
  );
}
