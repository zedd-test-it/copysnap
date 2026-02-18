import type {
  PlatformOption,
  ToneOption,
  CampaignObjectiveOption,
  AwarenessStageOption,
  IndustryOption,
  ContentLengthOption,
} from "@/types";

export const PLATFORMS: PlatformOption[] = [
  { id: "blog", label: "블로그", icon: "FileText", description: "SEO 최적화 블로그 포스트" },
  { id: "instagram", label: "인스타그램", icon: "Instagram", description: "SNS 피드 & 릴스" },
  { id: "youtube", label: "유튜브", icon: "Youtube", description: "스크립트 & 설명" },
  { id: "email", label: "이메일", icon: "Mail", description: "뉴스레터 & 콜드메일" },
  { id: "fiction", label: "소설·시나리오", icon: "BookOpen", description: "스토리텔링 콘텐츠" },
];

export const TONES: ToneOption[] = [
  { id: "logical", label: "논리적인", emoji: "🧠" },
  { id: "emotional", label: "감성적인", emoji: "💖" },
  { id: "humorous", label: "유머러스한", emoji: "😄" },
  { id: "urgent", label: "긴급한(FOMO)", emoji: "🔥" },
  { id: "professional", label: "전문적인", emoji: "👔" },
];

export const CAMPAIGN_OBJECTIVES: CampaignObjectiveOption[] = [
  { id: "awareness", label: "브랜드 인지도 향상" },
  { id: "lead_generation", label: "리드 생성 (가입·문의)" },
  { id: "conversion", label: "전환·구매 유도" },
  { id: "retention", label: "재구매·리텐션" },
  { id: "event_promotion", label: "이벤트·프로모션 홍보" },
];

export const AWARENESS_STAGES: AwarenessStageOption[] = [
  { id: "unaware", label: "무인지 (Unaware)", description: "문제 자체를 모름" },
  { id: "problem_aware", label: "문제 인식 (Problem-Aware)", description: "문제는 알지만 해결책 모름" },
  { id: "solution_aware", label: "해결책 인식 (Solution-Aware)", description: "해결책은 알지만 우리 제품 모름" },
  { id: "product_aware", label: "제품 인식 (Product-Aware)", description: "우리 제품 알지만 확신 없음" },
  { id: "most_aware", label: "구매 직전 (Most-Aware)", description: "구매 의사 있음" },
];

export const INDUSTRIES: IndustryOption[] = [
  { id: "beauty", label: "뷰티·화장품" },
  { id: "tech", label: "IT·테크" },
  { id: "fnb", label: "F&B·식품" },
  { id: "fashion", label: "패션·의류" },
  { id: "education", label: "교육" },
  { id: "healthcare", label: "헬스케어" },
  { id: "finance", label: "금융" },
  { id: "travel", label: "여행·레저" },
  { id: "other", label: "기타 (직접 입력)" },
];

export const CONTENT_LENGTHS: ContentLengthOption[] = [
  { id: "short", label: "숏폼", description: "~100자" },
  { id: "medium", label: "미디엄", description: "~500자" },
  { id: "long", label: "롱폼", description: "1000자+" },
];

export const TARGET_AUDIENCE_PRESETS = [
  "20대 여성",
  "20대 남성",
  "30대 직장인",
  "주부",
  "MZ세대",
  "시니어",
  "대학생",
  "자영업자",
] as const;

export const NAV_ITEMS = [
  { id: "generate" as const, label: "생성", href: "/", icon: "Sparkles" },
  { id: "history" as const, label: "보관함", href: "/history", icon: "Archive" },
  { id: "settings" as const, label: "설정", href: "/settings", icon: "Settings" },
] as const;
