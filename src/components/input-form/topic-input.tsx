"use client";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useGenerateStore } from "@/store/generate-store";

export const TopicInput = () => {
  const topic = useGenerateStore((s) => s.topic);
  const setTopic = useGenerateStore((s) => s.setTopic);

  return (
    <fieldset className="flex flex-col gap-2">
      <Label htmlFor="topic" className="text-sm font-semibold">
        주제 입력
      </Label>
      <Textarea
        id="topic"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="예: 여름 다이어트 식단, 신규 SaaS 런칭, 카페 오픈 이벤트..."
        className="min-h-24 resize-none rounded-xl text-base md:text-sm"
        maxLength={500}
        aria-label="마케팅 카피 주제 입력"
      />
      <span className="self-end text-xs text-muted-foreground">
        {topic.length}/500
      </span>
    </fieldset>
  );
};
