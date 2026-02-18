"use client";

import { useState } from "react";
import { ChevronDown, Settings2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGenerateStore } from "@/store/generate-store";
import type {
  CampaignObjective,
  AwarenessStage,
  Industry,
  ContentLength,
} from "@/types";
import {
  CAMPAIGN_OBJECTIVES,
  AWARENESS_STAGES,
  INDUSTRIES,
  CONTENT_LENGTHS,
} from "@/lib/constants";

export const AdvancedSettings = () => {
  const [isOpen, setIsOpen] = useState(false);

  const campaignObjective = useGenerateStore((s) => s.campaignObjective);
  const setCampaignObjective = useGenerateStore((s) => s.setCampaignObjective);
  const awarenessStage = useGenerateStore((s) => s.awarenessStage);
  const setAwarenessStage = useGenerateStore((s) => s.setAwarenessStage);
  const industry = useGenerateStore((s) => s.industry);
  const setIndustry = useGenerateStore((s) => s.setIndustry);
  const industryCustom = useGenerateStore((s) => s.industryCustom);
  const setIndustryCustom = useGenerateStore((s) => s.setIndustryCustom);
  const contentLength = useGenerateStore((s) => s.contentLength);
  const setContentLength = useGenerateStore((s) => s.setContentLength);

  return (
    <div className="flex flex-col gap-2">
      {/* Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 self-start rounded-lg px-1 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
        aria-expanded={isOpen}
        aria-controls="advanced-settings-panel"
      >
        <Settings2 className="h-3.5 w-3.5" />
        고급 설정
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Collapsible Panel */}
      <div
        id="advanced-settings-panel"
        className={cn(
          "grid gap-4 overflow-hidden transition-all duration-300 ease-in-out",
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4">
            {/* Campaign Objective */}
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                캠페인 목적
              </Label>
              <Select
                value={campaignObjective ?? ""}
                onValueChange={(v) => setCampaignObjective(v as CampaignObjective)}
              >
                <SelectTrigger className="w-full rounded-lg">
                  <SelectValue placeholder="선택 (선택사항)" />
                </SelectTrigger>
                <SelectContent position="popper">
                  {CAMPAIGN_OBJECTIVES.map((opt) => (
                    <SelectItem key={opt.id} value={opt.id}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Awareness Stage */}
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                고객 인식 단계
              </Label>
              <Select
                value={awarenessStage ?? ""}
                onValueChange={(v) => setAwarenessStage(v as AwarenessStage)}
              >
                <SelectTrigger className="w-full rounded-lg">
                  <SelectValue placeholder="선택 (선택사항)" />
                </SelectTrigger>
                <SelectContent position="popper">
                  {AWARENESS_STAGES.map((opt) => (
                    <SelectItem key={opt.id} value={opt.id}>
                      <span>{opt.label}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Industry */}
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                업종·카테고리
              </Label>
              <Select
                value={industry ?? ""}
                onValueChange={(v) => setIndustry(v as Industry)}
              >
                <SelectTrigger className="w-full rounded-lg">
                  <SelectValue placeholder="선택 (선택사항)" />
                </SelectTrigger>
                <SelectContent position="popper">
                  {INDUSTRIES.map((opt) => (
                    <SelectItem key={opt.id} value={opt.id}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {industry === "other" && (
                <Input
                  value={industryCustom}
                  onChange={(e) => setIndustryCustom(e.target.value)}
                  placeholder="업종을 직접 입력해주세요"
                  className="mt-1 rounded-lg text-sm"
                  aria-label="업종 직접 입력"
                />
              )}
            </div>

            {/* Content Length */}
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs font-medium text-muted-foreground">
                콘텐츠 길이
              </Label>
              <Select
                value={contentLength ?? ""}
                onValueChange={(v) => setContentLength(v as ContentLength)}
              >
                <SelectTrigger className="w-full rounded-lg">
                  <SelectValue placeholder="선택 (선택사항)" />
                </SelectTrigger>
                <SelectContent position="popper">
                  {CONTENT_LENGTHS.map((opt) => (
                    <SelectItem key={opt.id} value={opt.id}>
                      {opt.label} ({opt.description})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
