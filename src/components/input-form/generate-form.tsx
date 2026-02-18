"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, Loader2, RotateCcw, Bookmark, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useGenerateStore } from "@/store/generate-store";
import { usePresetStore } from "@/store/preset-store";
import { useCopyGenerator } from "@/hooks/use-copy-generator";
import { TopicInput } from "./topic-input";
import { PlatformSelector } from "./platform-selector";
import { ToneSelector } from "./tone-selector";
import { AudienceInput } from "./audience-input";
import { AdvancedSettings } from "./advanced-settings";
import { CopyResult } from "@/components/output-card/copy-result";
import { ResultSkeleton } from "@/components/output-card/result-skeleton";
import { PLATFORMS, TONES } from "@/lib/constants";
import { toast } from "sonner";
import type { Preset } from "@/types";

export const GenerateForm = () => {
  const [isShaking, setIsShaking] = useState(false);
  const resultRef = useRef<HTMLElement>(null);
  const topic = useGenerateStore((s) => s.topic);
  const platform = useGenerateStore((s) => s.platform);
  const tone = useGenerateStore((s) => s.tone);
  const targetAudience = useGenerateStore((s) => s.targetAudience);
  const toRequest = useGenerateStore((s) => s.toRequest);

  const presets = usePresetStore((s) => s.presets);
  const addPreset = usePresetStore((s) => s.addPreset);

  const { isGenerating, result, error, generate, setResult } = useCopyGenerator();

  const isValid = topic.trim().length > 0 && platform && tone;

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  const handleSubmit = async () => {
    if (!isValid) {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);

      const missing: string[] = [];
      if (!topic.trim()) missing.push("주제");
      if (!platform) missing.push("플랫폼");
      if (!tone) missing.push("톤앤매너");
      toast.error(`필수 항목을 입력해주세요: ${missing.join(", ")}`);
      return;
    }

    const request = toRequest();
    if (!request) return;

    await generate(request);
  };

  const handleRegenerate = async () => {
    const request = toRequest();
    if (!request) return;
    await generate(request);
  };

  const handleSavePreset = () => {
    if (!platform || !tone) {
      toast.error("플랫폼과 톤앤매너를 선택해야 프리셋을 저장할 수 있어요");
      return;
    }

    const store = useGenerateStore.getState();
    const platformLabel = PLATFORMS.find((p) => p.id === platform)?.label ?? platform;
    const toneLabel = TONES.find((t) => t.id === tone)?.label ?? tone;
    const name = `${platformLabel} · ${toneLabel}${targetAudience ? ` · ${targetAudience}` : ""}`;

    addPreset({
      name,
      platform,
      tone,
      targetAudience: store.targetAudience,
      campaignObjective: store.campaignObjective,
      awarenessStage: store.awarenessStage,
      industry: store.industry,
      industryCustom: store.industryCustom,
      contentLength: store.contentLength,
    });

    toast.success("현재 설정이 프리셋으로 저장되었습니다!");
  };

  const applyPreset = (preset: Preset) => {
    const store = useGenerateStore.getState();
    store.setPlatform(preset.platform);
    store.setTone(preset.tone);
    store.setTargetAudience(preset.targetAudience);
    if (preset.campaignObjective) store.setCampaignObjective(preset.campaignObjective);
    if (preset.awarenessStage) store.setAwarenessStage(preset.awarenessStage);
    if (preset.industry) store.setIndustry(preset.industry);
    if (preset.industryCustom) store.setIndustryCustom(preset.industryCustom);
    if (preset.contentLength) store.setContentLength(preset.contentLength);
    toast.success(`"${preset.name}" 적용 완료`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Quick Preset Chips */}
      {presets.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Zap className="h-3 w-3" /> 빠른 프리셋
          </span>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((preset) => (
              <Badge
                key={preset.id}
                variant="outline"
                className="cursor-pointer transition-colors hover:bg-[var(--brand-violet)]/10 hover:text-[var(--brand-violet)]"
                onClick={() => applyPreset(preset)}
              >
                ⚡ {preset.name}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="flex flex-col gap-6"
      >
        <TopicInput />
        <PlatformSelector />
        <ToneSelector />
        <AudienceInput />
        <AdvancedSettings />

        {/* Save Preset + CTA */}
        <div className="flex flex-col gap-2 pt-2">
          {platform && tone && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="w-full gap-1.5 text-xs text-muted-foreground"
              onClick={handleSavePreset}
            >
              <Bookmark className="h-3.5 w-3.5" />
              현재 설정을 프리셋으로 저장
            </Button>
          )}
          <Button
            type="submit"
            size="lg"
            disabled={isGenerating}
            className={`w-full rounded-xl bg-gradient-to-r from-[var(--brand-violet)] to-[var(--brand-pink)] text-base font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:glow-brand hover:shadow-xl active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 ${
              isShaking ? "animate-shake" : ""
            }`}
            aria-label="마케팅 카피 생성하기"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                카피 생성 중...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                카피 생성하기
              </>
            )}
          </Button>
        </div>
      </form>

      {/* Loading Skeleton */}
      {isGenerating && (
        <section className="flex flex-col gap-4">
          <h2 className="text-base font-bold">⏳ AI가 카피를 생성하고 있어요...</h2>
          <ResultSkeleton />
        </section>
      )}

      {/* Error State */}
      {error && !isGenerating && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4">
          <p className="text-sm text-destructive">{error}</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={handleRegenerate}
          >
            <RotateCcw className="mr-2 h-3.5 w-3.5" />
            다시 시도
          </Button>
        </div>
      )}

      {/* Result */}
      {result && !isGenerating && (
        <section ref={resultRef} className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">✨ 생성 결과</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRegenerate}
              disabled={isGenerating}
              className="gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              재생성
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            텍스트 위에 마우스를 올리면 편집할 수 있어요
          </p>
          <CopyResult result={result} onResultChange={setResult} />
        </section>
      )}
    </div>
  );
};
