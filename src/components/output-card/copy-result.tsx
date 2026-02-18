"use client";

import { Copy, Check, Pencil, Save, ClipboardList } from "lucide-react";
import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import type { GeneratedCopy } from "@/types";

interface CopyResultProps {
  result: GeneratedCopy;
  onResultChange?: (updated: GeneratedCopy) => void;
}

const CopyButton = ({ text, label }: { text: string; label: string }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setIsCopied(true);
    toast.success(`${label} 복사 완료!`);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-7 w-7 shrink-0"
      onClick={handleCopy}
      aria-label={`${label} 복사`}
    >
      {isCopied ? (
        <Check className="h-3.5 w-3.5 text-green-500" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-muted-foreground" />
      )}
    </Button>
  );
};

const EditableText = ({
  value,
  onChange,
  multiline = false,
  className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  className?: string;
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const ref = useRef<HTMLTextAreaElement | HTMLInputElement>(null);

  const startEdit = () => {
    setDraft(value);
    setIsEditing(true);
    setTimeout(() => ref.current?.focus(), 0);
  };

  const save = () => {
    setIsEditing(false);
    if (draft.trim() !== value) {
      onChange(draft.trim());
      toast.success("수정 완료!");
    }
  };

  const cancel = () => {
    setIsEditing(false);
    setDraft(value);
  };

  if (!isEditing) {
    return (
      <div className="group relative">
        <span className={className}>{value}</span>
        <button
          onClick={startEdit}
          className="absolute -right-1 -top-1 hidden rounded-md bg-secondary p-1 group-hover:inline-flex"
          aria-label="편집"
        >
          <Pencil className="h-3 w-3 text-muted-foreground" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      {multiline ? (
        <textarea
          ref={ref as React.RefObject<HTMLTextAreaElement>}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") cancel();
          }}
          rows={6}
          className="w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-ring"
        />
      ) : (
        <input
          ref={ref as React.RefObject<HTMLInputElement>}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") cancel();
          }}
          className="w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      )}
      <div className="flex gap-1.5">
        <Button size="sm" variant="default" className="h-7 gap-1 text-xs" onClick={save}>
          <Save className="h-3 w-3" /> 저장
        </Button>
        <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={cancel}>
          취소
        </Button>
      </div>
    </div>
  );
};

export const CopyResult = ({ result, onResultChange }: CopyResultProps) => {
  const updateField = useCallback(
    <K extends keyof GeneratedCopy>(key: K, value: GeneratedCopy[K]) => {
      onResultChange?.({ ...result, [key]: value });
    },
    [result, onResultChange],
  );

  const updateHookTitle = (index: number, value: string) => {
    const updated = [...result.hookTitles];
    updated[index] = value;
    updateField("hookTitles", updated);
  };

  const handleCopyAll = async () => {
    const parts = [
      `[제목]\n${result.hookTitles.map((t, i) => `${i + 1}. ${t}`).join("\n")}`,
      `\n[원라이너]\n${result.oneLiner}`,
      `\n[본문]\n${result.bodyContent}`,
      `\n[CTA]\n${result.cta}`,
      `\n[해시태그]\n${result.hashtags.map((h) => `#${h.replace(/^#/, "")}`).join(" ")}`,
    ];
    await navigator.clipboard.writeText(parts.join("\n"));
    toast.success("전체 결과가 복사되었습니다!");
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Copy All */}
      <div className="flex justify-end">
        <Button variant="outline" size="sm" className="gap-1.5 glass-card" onClick={handleCopyAll}>
          <ClipboardList className="h-3.5 w-3.5" />
          전체 복사
        </Button>
      </div>

      {/* Hook Titles */}
      <Card className="glass-card animate-fade-slide-up accent-stripe overflow-hidden transition-shadow duration-300 hover:shadow-lg hover:shadow-[var(--brand-violet)]/5" style={{ animationDelay: "0ms" }}>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">🎯 Hook Titles</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-1.5">
          {result.hookTitles.map((title, i) => (
            <div
              key={i}
              className="flex items-start justify-between gap-2 rounded-lg border border-border/30 bg-background/30 p-2.5 transition-all duration-200 hover:border-border/60 hover:bg-background/60"
            >
              <div className="flex min-w-0 flex-1 gap-2">
                <span className="shrink-0 text-sm font-bold text-[var(--brand-violet)]/60">{i + 1}.</span>
                <EditableText
                  value={title}
                  onChange={(v) => updateHookTitle(i, v)}
                  className="text-sm leading-relaxed"
                />
              </div>
              <CopyButton text={title} label={`제목 ${i + 1}`} />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* One-Liner */}
      <Card className="glass-card animate-fade-slide-up accent-stripe overflow-hidden transition-shadow duration-300 hover:shadow-lg hover:shadow-[var(--brand-violet)]/5" style={{ animationDelay: "80ms" }}>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">💬 One-Liner</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start justify-between gap-2 rounded-lg border border-border/30 bg-background/30 p-2.5">
            <EditableText
              value={result.oneLiner}
              onChange={(v) => updateField("oneLiner", v)}
              className="text-sm font-medium leading-relaxed"
            />
            <CopyButton text={result.oneLiner} label="원라이너" />
          </div>
        </CardContent>
      </Card>

      {/* Body Content */}
      <Card className="glass-card animate-fade-slide-up accent-stripe overflow-hidden transition-shadow duration-300 hover:shadow-lg hover:shadow-[var(--brand-violet)]/5" style={{ animationDelay: "160ms" }}>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center justify-between gap-2 text-sm">
            <span className="flex items-center gap-2">📝 Body Content</span>
            <CopyButton text={result.bodyContent} label="본문" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <EditableText
            value={result.bodyContent}
            onChange={(v) => updateField("bodyContent", v)}
            multiline
            className="whitespace-pre-wrap text-sm leading-relaxed"
          />
        </CardContent>
      </Card>

      {/* CTA */}
      <Card className="glass-card animate-fade-slide-up overflow-hidden border-[var(--brand-violet)]/20 transition-shadow duration-300 hover:glow-violet" style={{ animationDelay: "240ms" }}>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm">🔥 CTA</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-start justify-between gap-2 rounded-lg border border-[var(--brand-violet)]/20 bg-[var(--brand-violet)]/5 p-3">
            <EditableText
              value={result.cta}
              onChange={(v) => updateField("cta", v)}
              className="text-sm font-semibold text-[var(--brand-violet)]"
            />
            <CopyButton text={result.cta} label="CTA" />
          </div>
        </CardContent>
      </Card>

      {/* Hashtags */}
      <Card className="glass-card animate-fade-slide-up overflow-hidden transition-shadow duration-300 hover:shadow-lg hover:shadow-[var(--brand-pink)]/5" style={{ animationDelay: "320ms" }}>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center justify-between gap-2 text-sm">
            <span className="flex items-center gap-2">#️⃣ Hashtags</span>
            <CopyButton
              text={result.hashtags.map((h) => `#${h.replace(/^#/, "")}`).join(" ")}
              label="전체 해시태그"
            />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-1.5">
            {result.hashtags.map((tag, i) => (
              <Badge
                key={i}
                variant="secondary"
                className="cursor-pointer border border-transparent transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-pink)]/30 hover:bg-[var(--brand-pink)]/10 hover:text-[var(--brand-pink)] hover:shadow-sm"
                onClick={async () => {
                  const formatted = `#${tag.replace(/^#/, "")}`;
                  await navigator.clipboard.writeText(formatted);
                  toast.success(`${formatted} 복사 완료!`);
                }}
              >
                #{tag.replace(/^#/, "")}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
