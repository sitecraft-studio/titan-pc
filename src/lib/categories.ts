import type { LucideIcon } from "lucide-react";
import {
  Box,
  Cpu,
  Fan,
  Gauge,
  HardDrive,
  Keyboard,
  MemoryStick,
  Monitor,
  PcCase,
  CircuitBoard,
  Gamepad2,
  PlugZap,
} from "lucide-react";

export type CategorySlug =
  | "ready-pc"
  | "gpu"
  | "cpu"
  | "motherboard"
  | "ram"
  | "ssd"
  | "psu"
  | "case"
  | "cooling"
  | "monitor"
  | "peripherals";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}

export const categories: Category[] = [
  {
    slug: "ready-pc",
    name: "Готовые ПК",
    shortName: "ПК",
    description: "Собранные и протестированные машины под любые задачи",
    icon: Gamepad2,
    accent: "from-[#0055FF] to-[#00A3FF]",
  },
  {
    slug: "gpu",
    name: "Видеокарты",
    shortName: "GPU",
    description: "Графика нового поколения для 4K и трассировки лучей",
    icon: Gauge,
    accent: "from-[#00A3FF] to-[#0055FF]",
  },
  {
    slug: "cpu",
    name: "Процессоры",
    shortName: "CPU",
    description: "Флагманские чипы Intel и AMD для игр и работы",
    icon: Cpu,
    accent: "from-[#0055FF] to-[#5C7CFF]",
  },
  {
    slug: "motherboard",
    name: "Материнские платы",
    shortName: "MB",
    description: "Надёжная база с VRM, Wi-Fi 7 и RGB",
    icon: CircuitBoard,
    accent: "from-[#0077FF] to-[#00C2FF]",
  },
  {
    slug: "ram",
    name: "Оперативная память",
    shortName: "RAM",
    description: "Быстрая DDR5 для максимального FPS",
    icon: MemoryStick,
    accent: "from-[#0055FF] to-[#00A3FF]",
  },
  {
    slug: "ssd",
    name: "SSD накопители",
    shortName: "SSD",
    description: "Мгновенная загрузка игр и системы",
    icon: HardDrive,
    accent: "from-[#00A3FF] to-[#00D4FF]",
  },
  {
    slug: "psu",
    name: "Блоки питания",
    shortName: "PSU",
    description: "Стабильное питание с запасом мощности",
    icon: PlugZap,
    accent: "from-[#0055FF] to-[#00A3FF]",
  },
  {
    slug: "case",
    name: "Корпуса",
    shortName: "CASE",
    description: "Продуваемые корпуса с панорамным стеклом",
    icon: PcCase,
    accent: "from-[#0077FF] to-[#00C2FF]",
  },
  {
    slug: "cooling",
    name: "Охлаждение",
    shortName: "COOL",
    description: "Тихие СЖО и башни для горячих флагманов",
    icon: Fan,
    accent: "from-[#0055FF] to-[#00A3FF]",
  },
  {
    slug: "monitor",
    name: "Мониторы",
    shortName: "MON",
    description: "OLED, 240 Гц и сверхширокие форматы",
    icon: Monitor,
    accent: "from-[#00A3FF] to-[#0055FF]",
  },
  {
    slug: "peripherals",
    name: "Периферия",
    shortName: "PERIPH",
    description: "Клавиатуры, мыши и гарнитуры для победы",
    icon: Keyboard,
    accent: "from-[#0077FF] to-[#00C2FF]",
  },
];

export const categoryMap = Object.fromEntries(
  categories.map((category) => [category.slug, category]),
) as Record<CategorySlug, Category>;

export const categorySlugs = categories.map((category) => category.slug);

export function isCategorySlug(value: string | null | undefined): value is CategorySlug {
  return !!value && categorySlugs.includes(value as CategorySlug);
}

export type CategoryIcon = LucideIcon;
