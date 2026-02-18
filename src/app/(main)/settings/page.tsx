"use client";

import { Settings, Moon, Sun, Zap, Trash2, Archive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/hooks/use-theme";
import { usePresetStore } from "@/store/preset-store";
import { useHistoryStore } from "@/store/history-store";
import { PresetCard } from "@/components/preset/preset-card";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { Preset } from "@/types";
import { useGenerateStore } from "@/store/generate-store";

export default function SettingsPage() {
  const { isDark, toggleTheme } = useTheme();
  const router = useRouter();

  const presets = usePresetStore((s) => s.presets);
  const removePreset = usePresetStore((s) => s.removePreset);

  const historyCount = useHistoryStore((s) => s.items.length);
  const clearAllHistory = useHistoryStore((s) => s.clearAll);

  const applyPresetToForm = (preset: Preset) => {
    const store = useGenerateStore.getState();
    store.setPlatform(preset.platform);
    store.setTone(preset.tone);
    store.setTargetAudience(preset.targetAudience);
    if (preset.campaignObjective) store.setCampaignObjective(preset.campaignObjective);
    if (preset.awarenessStage) store.setAwarenessStage(preset.awarenessStage);
    if (preset.industry) store.setIndustry(preset.industry);
    if (preset.industryCustom) store.setIndustryCustom(preset.industryCustom);
    if (preset.contentLength) store.setContentLength(preset.contentLength);

    toast.success(`"${preset.name}" 프리셋이 적용되었습니다`);
    router.push("/");
  };

  const handleDeletePreset = (id: string) => {
    removePreset(id);
    toast.success("프리셋이 삭제되었습니다");
  };

  const handleClearHistory = () => {
    if (historyCount === 0) return;
    clearAllHistory();
    toast.success("모든 기록이 삭제되었습니다");
  };

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-1">
        <h1 className="flex items-center gap-2 text-lg font-bold">
          <Settings className="h-5 w-5 text-[var(--brand-violet)]" />
          설정
        </h1>
        <p className="text-sm text-muted-foreground">
          테마와 즐겨찾기 프리셋을 관리하세요
        </p>
      </section>

      {/* Theme */}
      <Card className="border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">테마</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              <span className="text-sm">{isDark ? "다크 모드" : "라이트 모드"}</span>
            </div>
            <Button variant="outline" size="sm" onClick={toggleTheme}>
              {isDark ? "라이트로 전환" : "다크로 전환"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Presets */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-bold">
            <Zap className="h-4 w-4 text-[var(--brand-violet)]" />
            저장된 프리셋
          </h2>
          <span className="text-xs text-muted-foreground">{presets.length}개</span>
        </div>

        {presets.length === 0 ? (
          <div className="glass-card flex min-h-[120px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border/50">
            <span className="animate-float text-2xl">⚡</span>
            <p className="text-xs text-muted-foreground">
              카피 생성 시 현재 설정을 프리셋으로 저장할 수 있어요
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {presets.map((preset) => (
              <PresetCard
                key={preset.id}
                preset={preset}
                onApply={applyPresetToForm}
                onDelete={handleDeletePreset}
              />
            ))}
          </div>
        )}
      </section>

      <Separator />

      {/* Data Management */}
      <Card className="border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">데이터 관리</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Archive className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">보관함 기록</span>
              <Badge variant="secondary" className="text-[10px]">{historyCount}개</Badge>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-1 text-xs text-destructive hover:bg-destructive/10"
              onClick={handleClearHistory}
              disabled={historyCount === 0}
            >
              <Trash2 className="h-3 w-3" />
              전체 삭제
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* App Info */}
      <div className="flex flex-col items-center gap-1 py-4">
        <p className="bg-gradient-to-r from-[var(--brand-violet)] to-[var(--brand-pink)] bg-clip-text text-sm font-bold text-transparent">
          CopySnap
        </p>
        <p className="text-[10px] text-muted-foreground">v0.1.0 — 스냅 한 번에, 팔리는 카피</p>
      </div>
    </div>
  );
}
