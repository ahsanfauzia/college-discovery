"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CompareState {
  selectedIds: string[];
  toggleCollege: (id: string) => void;
  removeCollege: (id: string) => void;
  clearAll: () => void;
  isSelected: (id: string) => boolean;
  canAddMore: () => boolean;
}

const MAX_COMPARE = 3;

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      selectedIds: [],
      toggleCollege: (id) => {
        const { selectedIds } = get();
        if (selectedIds.includes(id)) {
          set({ selectedIds: selectedIds.filter((x) => x !== id) });
        } else {
          if (selectedIds.length >= MAX_COMPARE) return;
          set({ selectedIds: [...selectedIds, id] });
        }
      },
      removeCollege: (id) => {
        set({ selectedIds: get().selectedIds.filter((x) => x !== id) });
      },
      clearAll: () => set({ selectedIds: [] }),
      isSelected: (id) => get().selectedIds.includes(id),
      canAddMore: () => get().selectedIds.length < MAX_COMPARE,
    }),
    { name: "college-compare-list" }
  )
);

export const MAX_COMPARE_ITEMS = MAX_COMPARE;
