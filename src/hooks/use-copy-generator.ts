"use client";

import { useState, useCallback, useRef } from "react";
import type { GenerateRequest, GeneratedCopy } from "@/types";
import { useHistoryStore } from "@/store/history-store";

interface UseCopyGeneratorReturn {
  isGenerating: boolean;
  result: GeneratedCopy | null;
  error: string | null;
  generate: (request: GenerateRequest) => Promise<void>;
  setResult: (result: GeneratedCopy) => void;
  reset: () => void;
}

export const useCopyGenerator = (): UseCopyGeneratorReturn => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedCopy | null>(null);
  const [error, setError] = useState<string | null>(null);
  const lastRequestRef = useRef<GenerateRequest | null>(null);
  const addItem = useHistoryStore((s) => s.addItem);

  const generate = useCallback(async (request: GenerateRequest) => {
    setIsGenerating(true);
    setError(null);
    setResult(null);
    lastRequestRef.current = request;

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? `요청 실패 (${res.status})`);
        return;
      }

      const generated = data as GeneratedCopy;
      setResult(generated);
      addItem(request, generated);
    } catch (err) {
      setError(
        err instanceof Error
          ? `네트워크 오류: ${err.message}`
          : "알 수 없는 오류가 발생했습니다."
      );
    } finally {
      setIsGenerating(false);
    }
  }, [addItem]);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { isGenerating, result, error, generate, setResult, reset };
};
