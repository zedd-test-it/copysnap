"use client";

import { useState, useMemo } from "react";
import { Archive, Search, Trash2, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useHistoryStore } from "@/store/history-store";
import { HistoryCard } from "@/components/history/history-card";
import { PLATFORMS } from "@/lib/constants";
import { toast } from "sonner";
import Link from "next/link";
import type { Platform } from "@/types";

const PAGE_SIZE = 10;

type FilterType = "all" | "favorites";

export default function HistoryPage() {
  const items = useHistoryStore((s) => s.items);
  const removeItem = useHistoryStore((s) => s.removeItem);
  const toggleFavorite = useHistoryStore((s) => s.toggleFavorite);
  const clearAll = useHistoryStore((s) => s.clearAll);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [platformFilter, setPlatformFilter] = useState<Platform | "all">("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    let list = [...items];

    if (filter === "favorites") {
      list = list.filter((item) => item.isFavorite);
    }

    if (platformFilter !== "all") {
      list = list.filter((item) => item.request.platform === platformFilter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (item) =>
          item.request.topic.toLowerCase().includes(q) ||
          item.result.oneLiner.toLowerCase().includes(q) ||
          item.result.hookTitles.some((t) => t.toLowerCase().includes(q)),
      );
    }

    return list;
  }, [items, filter, platformFilter, search]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleClearAll = () => {
    if (items.length === 0) return;
    clearAll();
    toast.success("모든 기록이 삭제되었습니다");
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <section className="flex flex-col gap-1">
          <h1 className="flex items-center gap-2 text-lg font-bold">
            <Archive className="h-5 w-5 text-[var(--brand-violet)]" />
            보관함
          </h1>
          <p className="text-sm text-muted-foreground">
            생성했던 마케팅 카피를 확인하고 관리하세요
          </p>
        </section>

        <div className="glass-card flex min-h-[300px] flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border/50">
          <span className="animate-float text-5xl">📸</span>
          <div className="flex flex-col items-center gap-1">
            <p className="text-sm font-medium text-muted-foreground">
              아직 아무것도 없네요
            </p>
            <p className="text-xs text-muted-foreground">
              첫 카피를 스냅해볼까요?
            </p>
          </div>
          <Link href="/">
            <Button size="sm" className="gap-1.5 bg-gradient-to-r from-[var(--brand-violet)] to-[var(--brand-pink)] text-white transition-all duration-200 hover:glow-brand hover:scale-105">
              <Sparkles className="h-3.5 w-3.5" />
              카피 생성하러 가기
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <section className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <h1 className="flex items-center gap-2 text-lg font-bold">
            <Archive className="h-5 w-5 text-[var(--brand-violet)]" />
            보관함
          </h1>
          <p className="text-xs text-muted-foreground">
            총 {items.length}개의 기록
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1 text-xs text-muted-foreground hover:text-destructive"
          onClick={handleClearAll}
        >
          <Trash2 className="h-3.5 w-3.5" />
          전체 삭제
        </Button>
      </section>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="주제, 제목, 원라이너로 검색..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          className="pl-9"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-1.5">
        <Badge
          variant={filter === "all" ? "default" : "outline"}
          className="cursor-pointer"
          onClick={() => { setFilter("all"); setVisibleCount(PAGE_SIZE); }}
        >
          전체
        </Badge>
        <Badge
          variant={filter === "favorites" ? "default" : "outline"}
          className="cursor-pointer gap-1"
          onClick={() => { setFilter("favorites"); setVisibleCount(PAGE_SIZE); }}
        >
          <Heart className="h-3 w-3" /> 즐겨찾기
        </Badge>

        <span className="mx-1 border-r border-border" />

        <Badge
          variant={platformFilter === "all" ? "secondary" : "outline"}
          className="cursor-pointer"
          onClick={() => { setPlatformFilter("all"); setVisibleCount(PAGE_SIZE); }}
        >
          모든 플랫폼
        </Badge>
        {PLATFORMS.map((p) => (
          <Badge
            key={p.id}
            variant={platformFilter === p.id ? "secondary" : "outline"}
            className="cursor-pointer"
            onClick={() => { setPlatformFilter(p.id); setVisibleCount(PAGE_SIZE); }}
          >
            {p.label}
          </Badge>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="glass-card flex min-h-[200px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border/50">
          <span className="animate-float text-3xl">🔍</span>
          <p className="text-sm text-muted-foreground">검색 결과가 없습니다</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {visibleItems.map((item) => (
            <HistoryCard
              key={item.id}
              item={item}
              onToggleFavorite={toggleFavorite}
              onDelete={removeItem}
            />
          ))}

          {hasMore && (
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            >
              더 보기 ({filtered.length - visibleCount}개 남음)
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
