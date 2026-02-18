"use client";

import { Sparkles } from "lucide-react";

const ShimmerBlock = ({ className = "", style }: { className?: string; style?: React.CSSProperties }) => (
  <div className={`animate-shimmer rounded-lg bg-muted ${className}`} style={style} />
);

export const ResultSkeleton = () => {
  return (
    <div className="flex flex-col gap-4">
      {/* AI Working Indicator */}
      <div className="flex items-center justify-center gap-2 py-4">
        <div className="animate-pulse-glow flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--brand-violet)] to-[var(--brand-pink)]">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
      </div>

      {/* Hook Titles */}
      <div className="glass-card flex flex-col gap-2 rounded-xl border border-border/30 p-4">
        <ShimmerBlock className="h-4 w-24" />
        <div className="flex flex-col gap-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <ShimmerBlock key={i} className="h-10 w-full" style={{ animationDelay: `${i * 100}ms` } as React.CSSProperties} />
          ))}
        </div>
      </div>

      {/* One-Liner */}
      <div className="glass-card flex flex-col gap-2 rounded-xl border border-border/30 p-4">
        <ShimmerBlock className="h-4 w-20" />
        <ShimmerBlock className="h-10 w-full" />
      </div>

      {/* Body Content */}
      <div className="glass-card flex flex-col gap-2 rounded-xl border border-border/30 p-4">
        <ShimmerBlock className="h-4 w-28" />
        <ShimmerBlock className="h-28 w-full" />
      </div>

      {/* CTA */}
      <div className="glass-card flex flex-col gap-2 rounded-xl border border-[var(--brand-violet)]/10 p-4">
        <ShimmerBlock className="h-4 w-12" />
        <ShimmerBlock className="h-10 w-full" />
      </div>

      {/* Hashtags */}
      <div className="glass-card flex flex-col gap-2 rounded-xl border border-border/30 p-4">
        <ShimmerBlock className="h-4 w-20" />
        <div className="flex flex-wrap gap-1.5">
          {Array.from({ length: 8 }).map((_, i) => (
            <ShimmerBlock key={i} className="h-6 w-16 rounded-full" style={{ animationDelay: `${i * 80}ms` } as React.CSSProperties} />
          ))}
        </div>
      </div>
    </div>
  );
};
