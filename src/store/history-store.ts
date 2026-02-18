import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { HistoryItem, GenerateRequest, GeneratedCopy } from "@/types";

interface HistoryState {
  items: HistoryItem[];
  addItem: (request: GenerateRequest, result: GeneratedCopy) => void;
  removeItem: (id: string) => void;
  toggleFavorite: (id: string) => void;
  clearAll: () => void;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (request, result) =>
        set((state) => ({
          items: [
            {
              id: result.id,
              request,
              result,
              createdAt: new Date().toISOString(),
              isFavorite: false,
            },
            ...state.items,
          ],
        })),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      toggleFavorite: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, isFavorite: !item.isFavorite } : item,
          ),
        })),

      clearAll: () => set({ items: [] }),
    }),
    { name: "copysnap-history" },
  ),
);
