import {
  Cpu,
  CircuitBoard,
  Gauge,
  MemoryStick,
  HardDrive,
  PlugZap,
  PcCase,
  Fan,
  type LucideIcon,
} from "lucide-react";
import type { CategorySlug } from "@/lib/categories";

export type BuilderSlot =
  | "cpu"
  | "motherboard"
  | "gpu"
  | "ram"
  | "ssd"
  | "psu"
  | "case"
  | "cooling";

export interface BuilderStep {
  id: BuilderSlot;
  title: string;
  shortTitle: string;
  description: string;
  category: CategorySlug;
  icon: LucideIcon;
}

export const builderSteps: BuilderStep[] = [
  {
    id: "cpu",
    title: "Процессор",
    shortTitle: "CPU",
    description: "Сердце сборки: выбираем платформу и количество ядер",
    category: "cpu",
    icon: Cpu,
  },
  {
    id: "motherboard",
    title: "Материнская плата",
    shortTitle: "MB",
    description: "Сокет, чипсет и форм-фактор под ваш процессор",
    category: "motherboard",
    icon: CircuitBoard,
  },
  {
    id: "gpu",
    title: "Видеокарта",
    shortTitle: "GPU",
    description: "Графика для 1440p, 4K или рабочих задач",
    category: "gpu",
    icon: Gauge,
  },
  {
    id: "ram",
    title: "Оперативная память",
    shortTitle: "RAM",
    description: "32 или 64 ГБ DDR5 с профилями EXPO/XMP",
    category: "ram",
    icon: MemoryStick,
  },
  {
    id: "ssd",
    title: "Накопитель",
    shortTitle: "SSD",
    description: "Быстрый NVMe для системы и игр",
    category: "ssd",
    icon: HardDrive,
  },
  {
    id: "psu",
    title: "Блок питания",
    shortTitle: "PSU",
    description: "Запас мощности и тишина под нагрузкой",
    category: "psu",
    icon: PlugZap,
  },
  {
    id: "case",
    title: "Корпус",
    shortTitle: "CASE",
    description: "Охлаждение, размеры и внешний вид",
    category: "case",
    icon: PcCase,
  },
  {
    id: "cooling",
    title: "Охлаждение",
    shortTitle: "COOL",
    description: "СЖО или башня под теплопакет процессора",
    category: "cooling",
    icon: Fan,
  },
];

export interface BuilderPreset {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tag: string;
  selection: Record<BuilderSlot, string>;
}

export const builderPresets: BuilderPreset[] = [
  {
    id: "starter",
    name: "Старт 1440p",
    tagline: "до 240 000 ₽",
    description: "Ryzen 7 7800X3D + RTX 4070 Ti Super — максимум FPS в 1440p.",
    tag: "1440p",
    selection: {
      cpu: "cpu-ryzen-7-7800x3d",
      motherboard: "mb-asus-b650e",
      gpu: "gpu-rtx-4070-ti-super",
      ram: "ram-kingston-fury-32",
      ssd: "ssd-samsung-990-pro-1tb",
      psu: "psu-corsair-rm1000x",
      case: "case-fractal-north",
      cooling: "cool-noctua-nh-d15",
    },
  },
  {
    id: "optimum",
    name: "Оптимум 4K",
    tagline: "до 300 000 ₽",
    description: "7800X3D + RTX 4080 Super — 4K Ultra и тихая СЖО.",
    tag: "4K",
    selection: {
      cpu: "cpu-ryzen-7-7800x3d",
      motherboard: "mb-asus-b650e",
      gpu: "gpu-rtx-4080-super",
      ram: "ram-corsair-vengeance-32",
      ssd: "ssd-wd-sn850x-2tb",
      psu: "psu-corsair-rm1000x",
      case: "case-nzxt-h7-flow",
      cooling: "cool-arctic-liquid-freezer-360",
    },
  },
  {
    id: "ultimate",
    name: "Максимум",
    tagline: "без компромиссов",
    description: "i9-14900K + RTX 4090 — флагман для 4K/240 Гц и рендера.",
    tag: "4K Ultra",
    selection: {
      cpu: "cpu-i9-14900k",
      motherboard: "mb-asus-maximus-z790",
      gpu: "gpu-rtx-4090-strix",
      ram: "ram-gskill-trident-32",
      ssd: "ssd-samsung-990-pro-2tb",
      psu: "psu-seasonic-prime-tx-1000",
      case: "case-lianli-o11-evo-xl",
      cooling: "cool-nzxt-kraken-elite-360",
    },
  },
];
