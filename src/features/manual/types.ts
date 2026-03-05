import { PaletteKey } from "@/features/theme/types";

export type ManualData = {
  name: string;
  role: string;
  pronouns: string;
  preferredChannels: string[];
  responseTime: string;
  meetingPreference: string;
  peakHours: string;
  deepWorkNeeds: string;
  collaborationStyle: string;
  giveFeedback: string;
  receiveFeedback: string;
  values: string[];
  motivations: string;
  strengths: string[];
  growthAreas: string[];
  quirks: string;
  funFacts: string;
  howToHelpMe: string;
  howICanHelpYou: string;
  palette: PaletteKey;
};
