"use client";

import { useTranslations } from "next-intl";
import { Sparkles } from "lucide-react";
import { Label } from "@/components/ui/label";
import { ManualData } from "@/features/manual/types";
import { AnimatedSection } from "@/components/common/animated-section";
import { DebouncedTextarea } from "@/components/common/debounced-textarea";

type Props = {
  data: ManualData;
  onChange: (update: Partial<ManualData>) => void;
};

export function SectionQuirks({ data, onChange }: Props) {
  const t = useTranslations("editor.quirks");

  return (
    <AnimatedSection delay={0.3}>
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Sparkles className="h-4 w-4" />
          {t("title")}
        </div>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="quirks" className="text-xs">
              {t("quirks")}
            </Label>
            <DebouncedTextarea
              id="quirks"
              placeholder={t("quirksPlaceholder")}
              value={data.quirks}
              onValueChange={(v) => onChange({ quirks: v })}
              rows={2}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="funFacts" className="text-xs">
              {t("funFacts")}
            </Label>
            <DebouncedTextarea
              id="funFacts"
              placeholder={t("funFactsPlaceholder")}
              value={data.funFacts}
              onValueChange={(v) => onChange({ funFacts: v })}
              rows={2}
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
