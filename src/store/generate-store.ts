import { create } from "zustand";
import type {
  Platform,
  Tone,
  CampaignObjective,
  AwarenessStage,
  Industry,
  ContentLength,
  GenerateRequest,
} from "@/types";

interface GenerateFormState {
  topic: string;
  platform: Platform | null;
  tone: Tone | null;
  targetAudience: string;
  campaignObjective: CampaignObjective | undefined;
  awarenessStage: AwarenessStage | undefined;
  industry: Industry | undefined;
  industryCustom: string;
  contentLength: ContentLength | undefined;

  setTopic: (v: string) => void;
  setPlatform: (v: Platform) => void;
  setTone: (v: Tone) => void;
  setTargetAudience: (v: string) => void;
  setCampaignObjective: (v: CampaignObjective) => void;
  setAwarenessStage: (v: AwarenessStage) => void;
  setIndustry: (v: Industry) => void;
  setIndustryCustom: (v: string) => void;
  setContentLength: (v: ContentLength) => void;
  reset: () => void;
  toRequest: () => GenerateRequest | null;
}

const initialState = {
  topic: "",
  platform: null as Platform | null,
  tone: null as Tone | null,
  targetAudience: "",
  campaignObjective: undefined as CampaignObjective | undefined,
  awarenessStage: undefined as AwarenessStage | undefined,
  industry: undefined as Industry | undefined,
  industryCustom: "",
  contentLength: undefined as ContentLength | undefined,
};

export const useGenerateStore = create<GenerateFormState>((set, get) => ({
  ...initialState,

  setTopic: (v) => set({ topic: v }),
  setPlatform: (v) => set({ platform: v }),
  setTone: (v) => set({ tone: v }),
  setTargetAudience: (v) => set({ targetAudience: v }),
  setCampaignObjective: (v) => set({ campaignObjective: v }),
  setAwarenessStage: (v) => set({ awarenessStage: v }),
  setIndustry: (v) => set({ industry: v }),
  setIndustryCustom: (v) => set({ industryCustom: v }),
  setContentLength: (v) => set({ contentLength: v }),
  reset: () => set(initialState),

  toRequest: () => {
    const s = get();
    if (!s.topic.trim() || !s.platform || !s.tone) return null;
    return {
      topic: s.topic.trim(),
      platform: s.platform,
      tone: s.tone,
      targetAudience: s.targetAudience.trim(),
      campaignObjective: s.campaignObjective,
      awarenessStage: s.awarenessStage,
      industry: s.industry,
      industryCustom: s.industry === "other" ? s.industryCustom.trim() : undefined,
      contentLength: s.contentLength,
    };
  },
}));
