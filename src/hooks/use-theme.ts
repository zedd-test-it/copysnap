"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/store/theme-store";

export const useTheme = () => {
  const initTheme = useThemeStore((s) => s.initTheme);
  const theme = useThemeStore((s) => s.theme);
  const isDark = useThemeStore((s) => s.isDark);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return { theme, isDark, toggleTheme } as const;
};
