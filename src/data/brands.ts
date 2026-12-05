import type { Brand } from "@/lib/product-types";

export const brands: Brand[] = [
  { name: "NVIDIA", tagline: "GeForce RTX" },
  { name: "AMD", tagline: "Radeon & Ryzen" },
  { name: "Intel", tagline: "Core" },
  { name: "ASUS", tagline: "ROG" },
  { name: "MSI", tagline: "Gaming" },
  { name: "Gigabyte", tagline: "Aorus" },
  { name: "Kingston", tagline: "Fury" },
  { name: "Corsair", tagline: "Vengeance" },
  { name: "Samsung", tagline: "990 Pro" },
  { name: "WD", tagline: "Black" },
  { name: "Seasonic", tagline: "Prime" },
  { name: "be quiet!", tagline: "Dark Power" },
  { name: "Lian Li", tagline: "O11" },
  { name: "NZXT", tagline: "Kraken" },
  { name: "Fractal", tagline: "North" },
  { name: "Noctua", tagline: "NH-D15" },
  { name: "LG", tagline: "UltraGear" },
  { name: "Razer", tagline: "Huntsman" },
];

export const faqs = [
  {
    question: "Можно ли собрать ПК под свой бюджет?",
    answer:
      "Да. В конфигураторе можно выбрать комплектующие по бюджету, а наши инженеры проверят совместимость. Если нужна помощь — напишите в Telegram или позвоните, подберём сборку бесплатно.",
  },
  {
    question: "Сколько занимает сборка и доставка?",
    answer:
      "Готовые ПК со склада в СПб отгружаем в день заказа. Сборка под заказ — от 24 часов. Доставка по Санкт-Петербургу — 1 день, по России — от 2 до 5 дней. Все отправления застрахованы.",
  },
  {
    question: "Какая гарантия на компьютеры и комплектующие?",
    answer:
      "На сборку — 3 года, на комплектующие действует официальная гарантия производителя. Сервисный центр PLAYZONE находится в СПб, диагностика и ремонт — бесплатно в гарантийный период.",
  },
  {
    question: "Можно ли оформить рассрочку?",
    answer:
      "Да, доступна рассрочка 0% до 24 месяцев от банков-партнёров. Оформление занимает около 5 минут в шоуруме или онлайн. Первоначальный взнос не требуется.",
  },
  {
    question: "Вы тестируете компьютеры перед отправкой?",
    answer:
      "Каждый ПК проходит 48-часовой стресс-тест: игры, рендер, проверка температур и стабильности питания. Результаты тестов прикладываем к заказу.",
  },
  {
    question: "Что делать, если комплектующее не подошло?",
    answer:
      "Вернуть или обменять неиспользованный товар можно в течение 14 дней. Для сборок мы бесплатно заменим несовместимую деталь, если ошибку допустили наши инженеры.",
  },
];
