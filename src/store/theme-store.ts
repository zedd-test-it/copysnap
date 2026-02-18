import { create } from "zustand";

type Theme = "dark" | "light";

const STORAGE_KEY = "copysnap-theme";

interface ThemeState {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  initTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: "dark",
  isDark: true,

  initTheme: () => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
    const initial = stored ?? "dark";
    set({ theme: initial, isDark: initial === "dark" });
    document.documentElement.classList.toggle("dark", initial === "dark");
  },

  toggleTheme: () => {
    const next = get().theme === "dark" ? "light" : "dark";
    set({ theme: next, isDark: next === "dark" });
    localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.classList.toggle("dark", next === "dark");
  },
}));
