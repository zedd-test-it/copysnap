// ─── Platform ───
export type Platform =
  | "blog"
  | "instagram"
  | "youtube"
  | "email"
  | "fiction";

export interface PlatformOption {
  id: Platform;
  label: string;
  icon: string;
  description: string;
}

// ─── Tone & Voice ───
export type Tone =
  | "logical"
  | "emotional"
  | "humorous"
  | "urgent"
  | "professional";

export interface ToneOption {
  id: Tone;
  label: string;
  emoji: string;
}

// ─── Campaign Objective ───
export type CampaignObjective =
  | "awareness"
  | "lead_generation"
  | "conversion"
  | "retention"
  | "event_promotion";

export interface CampaignObjectiveOption {
  id: CampaignObjective;
  label: string;
}

// ─── Customer Awareness Stage (Schwartz 5 Stages) ───
export type AwarenessStage =
  | "unaware"
  | "problem_aware"
  | "solution_aware"
  | "product_aware"
  | "most_aware";

export interface AwarenessStageOption {
  id: AwarenessStage;
  label: string;
  description: string;
}

// ─── Industry / Category ───
export type Industry =
  | "beauty"
  | "tech"
  | "fnb"
  | "fashion"
  | "education"
  | "healthcare"
  | "finance"
  | "travel"
  | "other";

export interface IndustryOption {
  id: Industry;
  label: string;
}

// ─── Content Length ───
export type ContentLength = "short" | "medium" | "long";

export interface ContentLengthOption {
  id: ContentLength;
  label: string;
  description: string;
}

// ─── Generate Request (8 input params) ───
export interface GenerateRequest {
  topic: string;
  platform: Platform;
  tone: Tone;
  targetAudience: string;
  campaignObjective?: CampaignObjective;
  awarenessStage?: AwarenessStage;
  industry?: Industry;
  industryCustom?: string;
  contentLength?: ContentLength;
}

// ─── Generated Copy ───
export interface GeneratedCopy {
  id: string;
  hookTitles: string[];
  oneLiner: string;
  bodyContent: string;
  cta: string;
  hashtags: string[];
}

// ─── History ───
export interface HistoryItem {
  id: string;
  request: GenerateRequest;
  result: GeneratedCopy;
  createdAt: string;
  isFavorite: boolean;
}

// ─── Preset ───
export interface Preset {
  id: string;
  name: string;
  platform: Platform;
  tone: Tone;
  targetAudience: string;
  campaignObjective?: CampaignObjective;
  awarenessStage?: AwarenessStage;
  industry?: Industry;
  industryCustom?: string;
  contentLength?: ContentLength;
}
