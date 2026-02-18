"use client";

import { Trash2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PLATFORMS, TONES, CAMPAIGN_OBJECTIVES, AWARENESS_STAGES, INDUSTRIES, CONTENT_LENGTHS } from "@/lib/constants";
import type { Preset } from "@/types";

interface PresetCardProps {
  preset: Preset;
  onApply: (preset: Preset) => void;
  onDelete: (id: string) => void;
}

export const PresetCard = ({ preset, onApply, onDelete }: PresetCardProps) => {
  const platform = PLATFORMS.find((p) => p.id === preset.platform);
  const tone = TONES.find((t) => t.id === preset.tone);
  const objective = preset.campaignObjective
    ? CAMPAIGN_OBJECTIVES.find((c) => c.id === preset.campaignObjective)
    : null;
  const awareness = preset.awarenessStage
    ? AWARENESS_STAGES.find((a) => a.id === preset.awarenessStage)
    : null;
  const industry = preset.industry
    ? INDUSTRIES.find((ind) => ind.id === preset.industry)
    : null;
  const length = preset.contentLength
    ? CONTENT_LENGTHS.find((l) => l.id === preset.contentLength)
    : null;

  return (
    <Card className="border-border/60 transition-shadow hover:shadow-md">
      <CardContent className="flex flex-col gap-2.5 pt-4">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold">{preset.name}</p>
          <div className="flex shrink-0 gap-0.5">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => onApply(preset)}
              aria-label="프리셋 적용"
            >
              <Zap className="h-3.5 w-3.5 text-[var(--brand-violet)]" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-destructive"
              onClick={() => onDelete(preset.id)}
              aria-label="프리셋 삭제"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {platform && <Badge variant="secondary" className="text-[10px]">{platform.label}</Badge>}
          {tone && <Badge variant="outline" className="text-[10px]">{tone.emoji} {tone.label}</Badge>}
          {preset.targetAudience && (
            <Badge variant="outline" className="text-[10px]">{preset.targetAudience}</Badge>
          )}
          {objective && <Badge variant="outline" className="text-[10px]">{objective.label}</Badge>}
          {awareness && <Badge variant="outline" className="text-[10px]">{awareness.label}</Badge>}
          {industry && (
            <Badge variant="outline" className="text-[10px]">
              {industry.id === "other" ? preset.industryCustom : industry.label}
            </Badge>
          )}
          {length && <Badge variant="outline" className="text-[10px]">{length.label}</Badge>}
        </div>
      </CardContent>
    </Card>
  );
};
