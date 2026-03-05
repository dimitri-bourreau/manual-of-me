"use client";

import { forwardRef } from "react";
import { useTranslations } from "next-intl";
import { ManualData } from "@/features/manual/types";
import { hasContent } from "@/features/manual/utils";
import { ManualHeader } from "./manual-header";
import { ManualSection, ManualField } from "./manual-section";
import { Separator } from "@/components/ui/separator";

type Props = {
  data: ManualData;
  photo: string;
  paletteStyles: React.CSSProperties;
};

export const ManualCard = forwardRef<HTMLDivElement, Props>(
  function ManualCard({ data, photo, paletteStyles }, ref) {
    const t = useTranslations("preview");
    const tc = useTranslations("editor.communication");
    const tw = useTranslations("editor.workStyle");
    const tv = useTranslations("editor.values");
    const ts = useTranslations("editor.strengths");

    const channelMap = Object.fromEntries(
      ["slack", "email", "video", "inPerson", "phone"].map((k) => [
        k,
        tc(`channelOptions.${k}`),
      ])
    );
    const responseMap = Object.fromEntries(
      ["immediate", "withinHour", "sameDay", "nextDay"].map((k) => [
        k,
        tc(`responseOptions.${k}`),
      ])
    );
    const meetingMap = Object.fromEntries(
      ["minimal", "asNeeded", "regular", "loveThem"].map((k) => [
        k,
        tc(`meetingOptions.${k}`),
      ])
    );
    const peakMap = Object.fromEntries(
      ["earlyMorning", "morning", "afternoon", "evening", "night"].map((k) => [
        k,
        tw(`peakOptions.${k}`),
      ])
    );
    const collabMap = Object.fromEntries(
      ["solo", "pair", "mixed", "async"].map((k) => [
        k,
        tw(`collaborationOptions.${k}`),
      ])
    );
    const valueMap = Object.fromEntries(
      [
        "transparency", "autonomy", "collaboration", "creativity",
        "impact", "growth", "balance", "quality", "empathy", "innovation",
      ].map((k) => [k, tv(`valueOptions.${k}`)])
    );
    const strengthMap = Object.fromEntries(
      [
        "strategic", "communication", "technical", "leadership",
        "creativity", "organization", "empathy", "problemSolving",
        "adaptability", "mentoring",
      ].map((k) => [k, ts(`strengthOptions.${k}`)])
    );
    const growthMap = Object.fromEntries(
      [
        "publicSpeaking", "delegation", "patience", "boundaries",
        "networking", "writing", "leadership", "timeManagement",
      ].map((k) => [k, ts(`growthOptions.${k}`)])
    );

    const hasCommunication =
      hasContent(data.preferredChannels) ||
      hasContent(data.responseTime) ||
      hasContent(data.meetingPreference);
    const hasWorkStyle =
      hasContent(data.peakHours) ||
      hasContent(data.deepWorkNeeds) ||
      hasContent(data.collaborationStyle);
    const hasFeedback =
      hasContent(data.giveFeedback) || hasContent(data.receiveFeedback);
    const hasValues =
      hasContent(data.values) || hasContent(data.motivations);
    const hasStrengths =
      hasContent(data.strengths) || hasContent(data.growthAreas);
    const hasQuirks =
      hasContent(data.quirks) || hasContent(data.funFacts);
    const hasHelp =
      hasContent(data.howToHelpMe) || hasContent(data.howICanHelpYou);

    const hasAnyContent =
      hasCommunication ||
      hasWorkStyle ||
      hasFeedback ||
      hasValues ||
      hasStrengths ||
      hasQuirks ||
      hasHelp ||
      hasContent(data.name);

    return (
      <div
        ref={ref}
        className="rounded-xl p-6 shadow-sm"
        style={{
          ...paletteStyles,
          backgroundColor: "var(--manual-secondary)",
          minWidth: 320,
        }}
      >
        {!hasAnyContent ? (
          <p
            className="py-12 text-center text-sm italic"
            style={{ color: "var(--manual-text)", opacity: 0.5 }}
          >
            {t("empty")}
          </p>
        ) : (
          <div className="space-y-5">
            <ManualHeader
              name={data.name}
              role={data.role}
              pronouns={data.pronouns}
              photo={photo}
            />

            {hasCommunication && (
              <>
                <Separator style={{ backgroundColor: "var(--manual-accent)", opacity: 0.3 }} />
                <ManualSection title={t("communication")}>
                  <ManualField
                    label={t("channels")}
                    value={data.preferredChannels}
                    translationMap={channelMap}
                  />
                  <ManualField
                    label={t("responseTime")}
                    value={responseMap[data.responseTime] ?? data.responseTime}
                  />
                  <ManualField
                    label={t("meetings")}
                    value={meetingMap[data.meetingPreference] ?? data.meetingPreference}
                  />
                </ManualSection>
              </>
            )}

            {hasWorkStyle && (
              <>
                <Separator style={{ backgroundColor: "var(--manual-accent)", opacity: 0.3 }} />
                <ManualSection title={t("workStyle")}>
                  <ManualField
                    label={t("peakHours")}
                    value={peakMap[data.peakHours] ?? data.peakHours}
                  />
                  <ManualField label={t("deepWork")} value={data.deepWorkNeeds} />
                  <ManualField
                    label={t("collaboration")}
                    value={collabMap[data.collaborationStyle] ?? data.collaborationStyle}
                  />
                </ManualSection>
              </>
            )}

            {hasFeedback && (
              <>
                <Separator style={{ backgroundColor: "var(--manual-accent)", opacity: 0.3 }} />
                <ManualSection title={t("feedback")}>
                  <ManualField label={t("giveFeedback")} value={data.giveFeedback} />
                  <ManualField label={t("receiveFeedback")} value={data.receiveFeedback} />
                </ManualSection>
              </>
            )}

            {hasValues && (
              <>
                <Separator style={{ backgroundColor: "var(--manual-accent)", opacity: 0.3 }} />
                <ManualSection title={t("values")}>
                  <ManualField
                    label={t("coreValues")}
                    value={data.values}
                    translationMap={valueMap}
                  />
                  <ManualField label={t("motivations")} value={data.motivations} />
                </ManualSection>
              </>
            )}

            {hasStrengths && (
              <>
                <Separator style={{ backgroundColor: "var(--manual-accent)", opacity: 0.3 }} />
                <ManualSection title={t("strengths")}>
                  <ManualField
                    label={t("myStrengths")}
                    value={data.strengths}
                    translationMap={strengthMap}
                  />
                  <ManualField
                    label={t("growthAreas")}
                    value={data.growthAreas}
                    translationMap={growthMap}
                  />
                </ManualSection>
              </>
            )}

            {hasQuirks && (
              <>
                <Separator style={{ backgroundColor: "var(--manual-accent)", opacity: 0.3 }} />
                <ManualSection title={t("quirks")}>
                  <ManualField label={t("quirksLabel")} value={data.quirks} />
                  <ManualField label={t("funFacts")} value={data.funFacts} />
                </ManualSection>
              </>
            )}

            {hasHelp && (
              <>
                <Separator style={{ backgroundColor: "var(--manual-accent)", opacity: 0.3 }} />
                <ManualSection title={t("help")}>
                  <ManualField label={t("howToHelpMe")} value={data.howToHelpMe} />
                  <ManualField label={t("howICanHelpYou")} value={data.howICanHelpYou} />
                </ManualSection>
              </>
            )}
          </div>
        )}
      </div>
    );
  }
);
