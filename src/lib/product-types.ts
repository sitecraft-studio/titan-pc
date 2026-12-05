import type { CategorySlug } from "./categories";

export type Socket = "LGA1700" | "AM5";
export type MemoryType = "DDR5" | "DDR4";
export type FormFactor = "E-ATX" | "ATX" | "Micro-ATX" | "Mini-ITX";
export type ProductCondition = "new" | "open-box";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  badge?: string;
  inStock: boolean;
  isHit?: boolean;
  isNew?: boolean;
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  /** Параметры для конфигуратора */
  socket?: Socket;
  memoryType?: MemoryType;
  formFactor?: FormFactor;
  supportedFormFactors?: FormFactor[];
  tdp?: number;
  wattage?: number;
  lengthMm?: number;
  maxGpuLengthMm?: number;
  maxCoolerHeightMm?: number;
  coolerHeightMm?: number;
  supportedSockets?: Socket[];
  maxTdp?: number;
  capacityGb?: number;
  speedMhz?: number;
  condition?: ProductCondition;
}

export interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  date: string;
  text: string;
  product: string;
  verified: boolean;
}

export interface Brand {
  name: string;
  tagline: string;
}
