"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { BuilderPreset, BuilderSlot } from "@/data/builder";

export type BuilderSelection = Partial<Record<BuilderSlot, string>>;

interface BuilderState {
  selection: BuilderSelection;
  assemblyService: boolean;
  activeStep: BuilderSlot;
  setPart: (slot: BuilderSlot, productId: string) => void;
  clearPart: (slot: BuilderSlot) => void;
  setActiveStep: (slot: BuilderSlot) => void;
  applyPreset: (preset: BuilderPreset) => void;
  reset: () => void;
  setAssemblyService: (enabled: boolean) => void;
}

export const useBuilderStore = create<BuilderState>()(
  persist(
    (set) => ({
      selection: {},
      assemblyService: true,
      activeStep: "cpu",
      setPart: (slot, productId) =>
        set((state) => ({
          selection: { ...state.selection, [slot]: productId },
        })),
      clearPart: (slot) =>
        set((state) => {
          const next = { ...state.selection };
          delete next[slot];
          return { selection: next };
        }),
      setActiveStep: (slot) => set({ activeStep: slot }),
      applyPreset: (preset) =>
        set({ selection: { ...preset.selection }, activeStep: "cooling" }),
      reset: () => set({ selection: {}, activeStep: "cpu" }),
      setAssemblyService: (enabled) => set({ assemblyService: enabled }),
    }),
    {
      name: "playzone-builder",
      storage: createJSONStorage(() => localStorage),
      version: 1,
      partialize: (state) => ({
        selection: state.selection,
        assemblyService: state.assemblyService,
      }),
    },
  ),
);
