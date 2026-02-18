"use client";

import { useState } from "react";
import { Heart, Trash2, Copy, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { PLATFORMS, TONES } from "@/lib/constants";
import type { HistoryItem } from "@/types";

interface HistoryCardProps {
  item: HistoryItem;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}

export const HistoryCard = ({ item, onToggleFavorite, onDelete }: HistoryCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const platformLabel = PLATFORMS.find((p) => p.id === item.request.platform)?.label ?? item.request.platform;
  const toneOption = TONES.find((t) => t.id === item.request.tone);
  const createdDate = new Date(item.createdAt);
  const timeAgo = getTimeAgo(createdDate);

  const handleCopyAll = async () => {
    const parts = [
      `[제목]\n${item.result.hookTitles.map((t, i) => `${i + 1}. ${t}`).join("\n")}`,
      `\n[원라이너]\n${item.result.oneLiner}`,
      `\n[본문]\n${item.result.bodyContent}`,
      `\n[CTA]\n${item.result.cta}`,
      `\n[해시태그]\n${item.result.hashtags.map((h) => `#${h.replace(/^#/, "")}`).join(" ")}`,
    ];
    await navigator.clipboard.writeText(parts.join("\n"));
    toast.success("전체 결과가 복사되었습니다!");
  };

  return (
    <Card className="animate-fade-slide-up border-border/60 transition-shadow hover:shadow-md">
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="truncate text-sm font-semibold leading-tight">{item.request.topic}</p>
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="secondary" className="text-[10px]">{platformLabel}</Badge>
            <Badge variant="outline" className="text-[10px]">
              {toneOption?.emoji} {toneOption?.label}
            </Badge>
            <span className="text-[10px] text-muted-foreground">{timeAgo}</span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => onToggleFavorite(item.id)}
            aria-label={item.isFavorite ? "즐겨찾기 해제" : "즐겨찾기"}
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                item.isFavorite ? "fill-[var(--brand-pink)] text-[var(--brand-pink)]" : "text-muted-foreground"
              }`}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={handleCopyAll}
            aria-label="전체 복사"
          >
            <Copy className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => {
              onDelete(item.id);
              toast.success("삭제되었습니다");
            }}
            aria-label="삭제"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-2 pt-0">
        {/* Preview: first hook title */}
        <p className="line-clamp-1 text-xs text-muted-foreground">
          {item.result.hookTitles[0]}
        </p>

        {/* One-Liner */}
        <p className="text-sm font-medium leading-relaxed">{item.result.oneLiner}</p>

        {/* Expandable */}
        <Button
          variant="ghost"
          size="sm"
          className="h-7 w-full gap-1 text-xs text-muted-foreground"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? (
            <>접기 <ChevronUp className="h-3 w-3" /></>
          ) : (
            <>더보기 <ChevronDown className="h-3 w-3" /></>
          )}
        </Button>

        {isExpanded && (
          <div className="flex flex-col gap-3 border-t border-border/50 pt-3">
            {/* All Hook Titles */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-muted-foreground">🎯 Hook Titles</span>
              {item.result.hookTitles.map((title, i) => (
                <p key={i} className="text-xs leading-relaxed">{i + 1}. {title}</p>
              ))}
            </div>

            {/* Body */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-muted-foreground">📝 본문</span>
              <p className="max-h-40 overflow-y-auto whitespace-pre-wrap text-xs leading-relaxed">
                {item.result.bodyContent}
              </p>
            </div>

            {/* CTA */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-muted-foreground">🔥 CTA</span>
              <p className="text-xs font-semibold text-[var(--brand-violet)]">{item.result.cta}</p>
            </div>

            {/* Hashtags */}
            <div className="flex flex-wrap gap-1">
              {item.result.hashtags.map((tag, i) => (
                <Badge key={i} variant="secondary" className="text-[10px]">
                  #{tag.replace(/^#/, "")}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

function getTimeAgo(date: Date): string {
  const now = Date.now();
  const diff = now - date.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "방금 전";
  if (mins < 60) return `${mins}분 전`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}일 전`;
  return date.toLocaleDateString("ko-KR");
}
