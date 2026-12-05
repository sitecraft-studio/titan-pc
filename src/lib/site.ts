export const siteConfig = {
  name: "PLAYZONE",
  suffix: "SPb",
  legalName: "PLAYZONE SPb",
  description:
    "Игровые компьютеры и комплектующие в Санкт-Петербурге. Собственная сборка, тестирование 48 часов, гарантия 3 года и доставка по всей России.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://sitecraft-studio.github.io/titan-pc",
  phone: "+7 (812) 555-40-90",
  phoneHref: "tel:+78125554090",
  email: "hello@playzonespb.ru",
  address: "Санкт-Петербург, Лиговский пр., 74, шоурум 2 этаж",
  workingHours: "Ежедневно 10:00–21:00",
  telegram: "https://t.me/playzonespb",
  vk: "https://vk.com/playzonespb",
  instagram: "https://instagram.com/playzonespb",
  freeShippingThreshold: 100_000,
  deliveryPrice: 990,
  warrantyYears: 3,
  buildTime: "24 часа",
  maxInstallmentMonths: 24,
} as const;

export function absoluteUrl(path = "") {
  if (!path) return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const mainNav = [
  { title: "Каталог", href: "/catalog" },
  { title: "Готовые ПК", href: "/catalog?category=ready-pc" },
  { title: "Конфигуратор", href: "/builder" },
  { title: "О нас", href: "/#about" },
  { title: "Доставка", href: "/#delivery" },
] as const;

export const footerNav = {
  catalog: [
    { title: "Готовые ПК", href: "/catalog?category=ready-pc" },
    { title: "Видеокарты", href: "/catalog?category=gpu" },
    { title: "Процессоры", href: "/catalog?category=cpu" },
    { title: "Материнские платы", href: "/catalog?category=motherboard" },
    { title: "Мониторы", href: "/catalog?category=monitor" },
  ],
  help: [
    { title: "Доставка и оплата", href: "/#delivery" },
    { title: "Гарантия и сервис", href: "/#warranty" },
    { title: "Рассрочка", href: "/#installment" },
    { title: "Связаться с нами", href: "/#contacts" },
  ],
  company: [
    { title: "О PLAYZONE", href: "/#about" },
    { title: "Отзывы", href: "/#reviews" },
    { title: "Конфигуратор ПК", href: "/builder" },
    { title: "Вакансии", href: "/#careers" },
  ],
} as const;

export const advantages = [
  {
    icon: "wrench",
    title: "Собственная сборка",
    description:
      "Собираем и тестируем каждый ПК в Санкт-Петербурге. 48 часов стресс-тестов перед отправкой.",
    metric: "48 ч",
    metricLabel: "тестирование",
  },
  {
    icon: "truck",
    title: "Бережная доставка",
    description:
      "Страховка, жёсткая упаковка и отслеживание. По СПб — в день заказа, по России — от 2 дней.",
    metric: "1–3 дня",
    metricLabel: "доставка",
  },
  {
    icon: "shield",
    title: "Гарантия 3 года",
    description:
      "Официальная гарантия на всё железо и сборку. Свой сервисный центр и подменные комплектующие.",
    metric: "3 года",
    metricLabel: "гарантия",
  },
  {
    icon: "credit-card",
    title: "Рассрочка 0%",
    description:
      "Оформляем рассрочку до 24 месяцев без переплат. Решение банка за 3 минуты прямо в шоуруме.",
    metric: "0%",
    metricLabel: "рассрочка",
  },
] as const;

export const trustBadges = [
  { icon: "cpu", label: "Только оригинальные комплектующие" },
  { icon: "badge-check", label: "Официальная гарантия производителей" },
  { icon: "zap", label: "Сборка за 24 часа" },
  { icon: "map-pin", label: "Шоурум в центре Санкт-Петербурга" },
] as const;
