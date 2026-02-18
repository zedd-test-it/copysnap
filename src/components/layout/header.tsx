"use client";

import { Zap, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";

export const Header = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 flex h-12 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur-md md:hidden">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--brand-violet)] to-[var(--brand-pink)] shadow-md shadow-[var(--brand-violet)]/25">
          <Zap className="h-4 w-4 text-white" />
        </div>
        <span className="text-sm font-bold tracking-tight">CopySnap</span>
      </div>

      {/* Dark Mode Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={toggleTheme}
        aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>
    </header>
  );
};
