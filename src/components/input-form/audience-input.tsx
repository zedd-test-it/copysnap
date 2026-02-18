"use client";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useGenerateStore } from "@/store/generate-store";
import { TARGET_AUDIENCE_PRESETS } from "@/lib/constants";

export const AudienceInput = () => {
  const targetAudience = useGenerateStore((s) => s.targetAudience);
  const setTargetAudience = useGenerateStore((s) => s.setTargetAudience);

  const selectedPresets = targetAudience
    ? targetAudience.split(", ").filter(Boolean)
    : [];

  const handlePresetClick = (preset: string) => {
    const isSelected = selectedPresets.includes(preset);

    let next: string[];
    if (isSelected) {
      next = selectedPresets.filter((p) => p !== preset);
    } else {
      const presetsOnly = selectedPresets.filter((p) =>
        (TARGET_AUDIENCE_PRESETS as readonly string[]).includes(p),
      );
      const customParts = selectedPresets.filter(
        (p) => !(TARGET_AUDIENCE_PRESETS as readonly string[]).includes(p),
      );
      next = [...presetsOnly, preset, ...customParts];
    }

    setTargetAudience(next.join(", "));
  };

  const handleCustomInput = (value: string) => {
    const presetsOnly = selectedPresets.filter((p) =>
      (TARGET_AUDIENCE_PRESETS as readonly string[]).includes(p),
    );

    if (!value.trim()) {
      setTargetAudience(presetsOnly.join(", "));
      return;
    }

    const parts = [...presetsOnly, value.trim()];
    setTargetAudience(parts.join(", "));
  };

  const customValue = selectedPresets
    .filter((p) => !(TARGET_AUDIENCE_PRESETS as readonly string[]).includes(p))
    .join(", ");

  return (
    <fieldset className="flex flex-col gap-2">
      <Label className="text-sm font-semibold">
        타겟 독자
        {selectedPresets.length > 1 && (
          <span className="ml-1.5 text-xs font-normal text-muted-foreground">
            ({selectedPresets.length}개 선택)
          </span>
        )}
      </Label>
      <div className="flex flex-wrap gap-1.5">
        {TARGET_AUDIENCE_PRESETS.map((preset) => {
          const isActive = selectedPresets.includes(preset);
          return (
            <button
              key={preset}
              type="button"
              onClick={() => handlePresetClick(preset)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-all",
                isActive
                  ? "border-[var(--brand-pink)] bg-[var(--brand-pink)]/10 text-[var(--brand-pink)]"
                  : "border-border text-muted-foreground hover:border-[var(--brand-pink)]/40 hover:text-foreground"
              )}
              aria-pressed={isActive}
              aria-label={`타겟 독자: ${preset}`}
            >
              {preset}
            </button>
          );
        })}
      </div>
      <Input
        value={customValue}
        onChange={(e) => handleCustomInput(e.target.value)}
        placeholder="직접 입력 (예: 30대 워킹맘, IT 스타트업 대표)"
        className="rounded-xl text-sm"
        aria-label="타겟 독자 직접 입력"
      />
    </fieldset>
  );
};
