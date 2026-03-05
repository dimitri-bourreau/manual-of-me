import {
  parseAsString,
  parseAsArrayOf,
  parseAsStringLiteral,
} from "nuqs";
import { paletteKeys } from "@/features/theme/palettes";

export const manualParsers = {
  name: parseAsString.withDefault(""),
  role: parseAsString.withDefault(""),
  pronouns: parseAsString.withDefault(""),
  preferredChannels: parseAsArrayOf(parseAsString, ",").withDefault([]),
  responseTime: parseAsString.withDefault(""),
  meetingPreference: parseAsString.withDefault(""),
  peakHours: parseAsString.withDefault(""),
  deepWorkNeeds: parseAsString.withDefault(""),
  collaborationStyle: parseAsString.withDefault(""),
  giveFeedback: parseAsString.withDefault(""),
  receiveFeedback: parseAsString.withDefault(""),
  values: parseAsArrayOf(parseAsString, ",").withDefault([]),
  motivations: parseAsString.withDefault(""),
  strengths: parseAsArrayOf(parseAsString, ",").withDefault([]),
  growthAreas: parseAsArrayOf(parseAsString, ",").withDefault([]),
  quirks: parseAsString.withDefault(""),
  funFacts: parseAsString.withDefault(""),
  howToHelpMe: parseAsString.withDefault(""),
  howICanHelpYou: parseAsString.withDefault(""),
  palette: parseAsStringLiteral(paletteKeys).withDefault("lavender"),
};
