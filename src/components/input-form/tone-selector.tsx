"use client";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { useGenerateStore } from "@/store/generate-store";
import { TONES } from "@/lib/constants";

export const ToneSelector = () => {
  const tone = useGenerateStore((s) => s.tone);
  const setTone = useGenerateStore((s) => s.setTone);

  return (
    <fieldset className="flex flex-col gap-2">
      <Label className="text-sm font-semibold">톤앤매너</Label>
      <div className="flex flex-wrap gap-2">
        {TONES.map(({ id, label, emoji }) => {
          const isActive = tone === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTone(id)}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200",
                isActive
                  ? "glow-violet scale-[1.05] border-[var(--brand-violet)] bg-[var(--brand-violet)]/15 text-[var(--brand-violet)]"
                  : "border-border text-muted-foreground hover:scale-[1.03] hover:border-[var(--brand-violet)]/40 hover:text-foreground"
              )}
              aria-pressed={isActive}
              aria-label={`${label} 톤 선택`}
            >
              <span className={cn("transition-transform duration-200", isActive && "scale-125")}>{emoji}</span>
              {label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
};
