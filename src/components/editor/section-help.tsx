"use client";

import { useTranslations } from "next-intl";
import { Handshake } from "lucide-react";
import { Label } from "@/components/ui/label";
import { ManualData } from "@/features/manual/types";
import { AnimatedSection } from "@/components/common/animated-section";
import { DebouncedTextarea } from "@/components/common/debounced-textarea";

type Props = {
  data: ManualData;
  onChange: (update: Partial<ManualData>) => void;
};

export function SectionHelp({ data, onChange }: Props) {
  const t = useTranslations("editor.help");

  return (
    <AnimatedSection delay={0.35}>
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Handshake className="h-4 w-4" />
          {t("title")}
        </div>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="howToHelpMe" className="text-xs">
              {t("howToHelpMe")}
            </Label>
            <DebouncedTextarea
              id="howToHelpMe"
              placeholder={t("howToHelpMePlaceholder")}
              value={data.howToHelpMe}
              onValueChange={(v) => onChange({ howToHelpMe: v })}
              rows={2}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="howICanHelpYou" className="text-xs">
              {t("howICanHelpYou")}
            </Label>
            <DebouncedTextarea
              id="howICanHelpYou"
              placeholder={t("howICanHelpYouPlaceholder")}
              value={data.howICanHelpYou}
              onValueChange={(v) => onChange({ howICanHelpYou: v })}
              rows={2}
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
