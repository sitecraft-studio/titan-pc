import { getProductById } from "@/data/products";
import type { BuilderSlot } from "@/data/builder";
import type { Product } from "@/lib/product-types";

export type BuilderSelection = Partial<Record<BuilderSlot, string>>;

export interface CompatibilityIssue {
  id: string;
  severity: "error" | "warning";
  title: string;
  message: string;
  parts: string[];
}

export interface BuildAnalysis {
  selectedProducts: Product[];
  selectedCount: number;
  total: number;
  estimatedWattage: number;
  recommendedPsu: number;
  issues: CompatibilityIssue[];
  isCompatible: boolean;
  missingSlots: BuilderSlot[];
}

const BASE_SYSTEM_WATTAGE = 120;

export function estimateWattage(selection: BuilderSelection) {
  const cpu = selection.cpu ? getProductById(selection.cpu) : undefined;
  const gpu = selection.gpu ? getProductById(selection.gpu) : undefined;
  const drives = selection.ssd ? 1 : 0;

  return BASE_SYSTEM_WATTAGE + (cpu?.tdp ?? 0) + (gpu?.tdp ?? 0) + drives * 10;
}

export function analyzeBuild(
  selection: BuilderSelection,
  slots: BuilderSlot[] = [
    "cpu",
    "motherboard",
    "gpu",
    "ram",
    "ssd",
    "psu",
    "case",
    "cooling",
  ],
): BuildAnalysis {
  const selectedProducts = Object.values(selection)
    .map((id) => (id ? getProductById(id) : undefined))
    .filter((product): product is Product => Boolean(product));

  const cpu = selection.cpu ? getProductById(selection.cpu) : undefined;
  const motherboard = selection.motherboard
    ? getProductById(selection.motherboard)
    : undefined;
  const gpu = selection.gpu ? getProductById(selection.gpu) : undefined;
  const ram = selection.ram ? getProductById(selection.ram) : undefined;
  const psu = selection.psu ? getProductById(selection.psu) : undefined;
  const pcCase = selection.case ? getProductById(selection.case) : undefined;
  const cooling = selection.cooling
    ? getProductById(selection.cooling)
    : undefined;

  const estimatedWattage = estimateWattage(selection);
  const recommendedPsu = Math.ceil((estimatedWattage * 1.25) / 50) * 50;
  const issues: CompatibilityIssue[] = [];

  if (cpu && motherboard && cpu.socket !== motherboard.socket) {
    issues.push({
      id: "socket-mismatch",
      severity: "error",
      title: "Несовместимый сокет",
      message: `${cpu.name} (${cpu.socket}) не подходит к ${motherboard.name} (${motherboard.socket}).`,
      parts: [cpu.id, motherboard.id],
    });
  }

  if (ram && motherboard && ram.memoryType !== motherboard.memoryType) {
    issues.push({
      id: "memory-mismatch",
      severity: "error",
      title: "Тип памяти не совпадает",
      message: `${ram.name} (${ram.memoryType}) не подходит к плате с ${motherboard.memoryType}.`,
      parts: [ram.id, motherboard.id],
    });
  }

  if (motherboard && pcCase) {
    const supported = pcCase.supportedFormFactors ?? [];
    if (supported.length > 0 && motherboard.formFactor && !supported.includes(motherboard.formFactor)) {
      issues.push({
        id: "form-factor-mismatch",
        severity: "error",
        title: "Форм-фактор не помещается",
        message: `${motherboard.formFactor} плата не поддерживается корпусом ${pcCase.name}.`,
        parts: [motherboard.id, pcCase.id],
      });
    }
  }

  if (gpu && pcCase && gpu.lengthMm && pcCase.maxGpuLengthMm) {
    if (gpu.lengthMm > pcCase.maxGpuLengthMm) {
      issues.push({
        id: "gpu-length",
        severity: "error",
        title: "Видеокарта слишком длинная",
        message: `${gpu.name} — ${gpu.lengthMm} мм, а корпус вмещает до ${pcCase.maxGpuLengthMm} мм.`,
        parts: [gpu.id, pcCase.id],
      });
    }
  }

  if (cooling && pcCase && cooling.coolerHeightMm && pcCase.maxCoolerHeightMm) {
    if (cooling.coolerHeightMm > pcCase.maxCoolerHeightMm) {
      issues.push({
        id: "cooler-height",
        severity: "error",
        title: "Кулер не помещается",
        message: `${cooling.name} — ${cooling.coolerHeightMm} мм, корпус вмещает до ${pcCase.maxCoolerHeightMm} мм.`,
        parts: [cooling.id, pcCase.id],
      });
    }
  }

  if (cpu && cooling) {
    const supported = cooling.supportedSockets ?? [];
    if (supported.length > 0 && cpu.socket && !supported.includes(cpu.socket)) {
      issues.push({
        id: "cooler-socket",
        severity: "error",
        title: "Кулер не поддерживает сокет",
        message: `${cooling.name} не имеет крепления ${cpu.socket}.`,
        parts: [cooling.id, cpu.id],
      });
    }

    if (cooling.maxTdp && cpu.tdp && cooling.maxTdp < cpu.tdp) {
      issues.push({
        id: "cooler-tdp",
        severity: "warning",
        title: "Недостаточный теплосъём",
        message: `${cooling.name} рассчитан на ${cooling.maxTdp} Вт, а ${cpu.name} выделяет до ${cpu.tdp} Вт.`,
        parts: [cooling.id, cpu.id],
      });
    }
  }

  if (psu && estimatedWattage > 0) {
    if (psu.wattage && psu.wattage < recommendedPsu) {
      issues.push({
        id: "psu-power",
        severity: "error",
        title: "Недостаточная мощность БП",
        message: `Расчётное потребление — ${estimatedWattage} Вт. Рекомендуем БП от ${recommendedPsu} Вт, выбран ${psu.wattage} Вт.`,
        parts: [psu.id],
      });
    }
  }

  if (gpu && !pcCase && gpu.lengthMm) {
    issues.push({
      id: "gpu-no-case",
      severity: "warning",
      title: "Проверьте длину видеокарты",
      message: `${gpu.name} занимает ${gpu.lengthMm} мм — убедитесь, что корпус подходит.`,
      parts: [gpu.id],
    });
  }

  const missingSlots = slots.filter((slot) => !selection[slot]);
  const total = selectedProducts.reduce((sum, product) => sum + product.price, 0);

  return {
    selectedProducts,
    selectedCount: selectedProducts.length,
    total,
    estimatedWattage,
    recommendedPsu,
    issues,
    isCompatible: issues.every((issue) => issue.severity !== "error"),
    missingSlots,
  };
}

export function getPartIssues(product: Product, selection: BuilderSelection) {
  const slot = getSlotForProduct(product);
  if (!slot) return [];

  return analyzeBuild({ ...selection, [slot]: product.id }).issues.filter(
    (issue) => issue.parts.includes(product.id),
  );
}

export function getSlotForProduct(product: Product): BuilderSlot | undefined {
  switch (product.category) {
    case "cpu":
      return "cpu";
    case "motherboard":
      return "motherboard";
    case "gpu":
      return "gpu";
    case "ram":
      return "ram";
    case "ssd":
      return "ssd";
    case "psu":
      return "psu";
    case "case":
      return "case";
    case "cooling":
      return "cooling";
    default:
      return undefined;
  }
}
