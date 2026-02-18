"use client";

import {
  FileText,
  Instagram,
  Youtube,
  Mail,
  BookOpen,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { useGenerateStore } from "@/store/generate-store";
import { PLATFORMS } from "@/lib/constants";

const ICON_MAP: Record<string, LucideIcon> = {
  FileText,
  Instagram,
  Youtube,
  Mail,
  BookOpen,
};

export const PlatformSelector = () => {
  const platform = useGenerateStore((s) => s.platform);
  const setPlatform = useGenerateStore((s) => s.setPlatform);

  return (
    <fieldset className="flex flex-col gap-2">
      <Label className="text-sm font-semibold">플랫폼 선택</Label>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {PLATFORMS.map(({ id, label, icon }) => {
          const Icon = ICON_MAP[icon];
          const isActive = platform === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => setPlatform(id)}
              className={cn(
                "glass-card flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-medium transition-all duration-200",
                isActive
                  ? "glow-violet scale-[1.03] border-[var(--brand-violet)] bg-[var(--brand-violet)]/15 text-[var(--brand-violet)]"
                  : "hover:scale-[1.02] border-border text-muted-foreground hover:border-[var(--brand-violet)]/40 hover:text-foreground"
              )}
              aria-pressed={isActive}
              aria-label={`${label} 플랫폼 선택`}
            >
              <Icon className={cn("h-5 w-5 transition-transform duration-200", isActive && "scale-110")} />
              {label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
};
