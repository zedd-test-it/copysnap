import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";
import { NextResponse } from "next/server";
import type { GenerateRequest, GeneratedCopy } from "@/types";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/prompts";

export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey || apiKey === "your_openai_api_key_here") {
      return NextResponse.json(
        { error: "OpenAI API 키가 설정되지 않았습니다. .env.local 파일을 확인해주세요." },
        { status: 500 }
      );
    }

    const body: GenerateRequest = await req.json();

    if (!body.topic?.trim() || !body.platform || !body.tone) {
      return NextResponse.json(
        { error: "필수 입력값(주제, 플랫폼, 톤)이 누락되었습니다." },
        { status: 400 }
      );
    }

    const systemPrompt = buildSystemPrompt(body);
    const userPrompt = buildUserPrompt(body.topic);

    const { text } = await generateText({
      model: openai("gpt-4o"),
      system: systemPrompt,
      prompt: userPrompt,
      temperature: 0.8,
      maxOutputTokens: 4096,
    });

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("[/api/generate] Non-JSON response:", text.slice(0, 500));
      return NextResponse.json(
        { error: "AI 응답을 파싱할 수 없습니다. 입력값을 확인하고 다시 시도해주세요." },
        { status: 502 }
      );
    }

    let parsed: { hookTitles?: string[]; oneLiner?: string; bodyContent?: string; cta?: string; hashtags?: string[] };
    try {
      parsed = JSON.parse(jsonMatch[0]);
    } catch {
      console.error("[/api/generate] JSON parse error:", jsonMatch[0].slice(0, 500));
      return NextResponse.json(
        { error: "AI 응답 형식이 올바르지 않습니다. 다시 시도해주세요." },
        { status: 502 }
      );
    }

    const result: GeneratedCopy = {
      id: crypto.randomUUID(),
      hookTitles: Array.isArray(parsed.hookTitles) ? parsed.hookTitles : [],
      oneLiner: parsed.oneLiner ?? "",
      bodyContent: parsed.bodyContent ?? "",
      cta: parsed.cta ?? "",
      hashtags: Array.isArray(parsed.hashtags) ? parsed.hashtags : [],
    };

    return NextResponse.json(result);
  } catch (err) {
    console.error("[/api/generate] Error:", err);

    const message =
      err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다.";

    const isRateLimit = message.includes("429") || message.includes("rate");
    const status = isRateLimit ? 429 : 500;
    const userMessage = isRateLimit
      ? "API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요."
      : `AI 생성 중 오류가 발생했습니다: ${message}`;

    return NextResponse.json({ error: userMessage }, { status });
  }
}
