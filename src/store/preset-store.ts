import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Preset, Platform, Tone, CampaignObjective, AwarenessStage, Industry, ContentLength } from "@/types";

interface PresetInput {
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

interface PresetState {
  presets: Preset[];
  addPreset: (input: PresetInput) => void;
  removePreset: (id: string) => void;
  updatePreset: (id: string, input: Partial<PresetInput>) => void;
}

export const usePresetStore = create<PresetState>()(
  persist(
    (set) => ({
      presets: [],

      addPreset: (input) =>
        set((state) => ({
          presets: [
            ...state.presets,
            { ...input, id: crypto.randomUUID() },
          ],
        })),

      removePreset: (id) =>
        set((state) => ({
          presets: state.presets.filter((p) => p.id !== id),
        })),

      updatePreset: (id, input) =>
        set((state) => ({
          presets: state.presets.map((p) =>
            p.id === id ? { ...p, ...input } : p,
          ),
        })),
    }),
    { name: "copysnap-presets" },
  ),
);
