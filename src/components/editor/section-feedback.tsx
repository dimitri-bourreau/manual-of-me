"use client";

import { useTranslations } from "next-intl";
import { MessageCircle } from "lucide-react";
import { Label } from "@/components/ui/label";
import { ManualData } from "@/features/manual/types";
import { AnimatedSection } from "@/components/common/animated-section";
import { DebouncedTextarea } from "@/components/common/debounced-textarea";

type Props = {
  data: ManualData;
  onChange: (update: Partial<ManualData>) => void;
};

export function SectionFeedback({ data, onChange }: Props) {
  const t = useTranslations("editor.feedback");

  return (
    <AnimatedSection delay={0.15}>
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <MessageCircle className="h-4 w-4" />
          {t("title")}
        </div>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="giveFeedback" className="text-xs">
              {t("giveFeedback")}
            </Label>
            <DebouncedTextarea
              id="giveFeedback"
              placeholder={t("giveFeedbackPlaceholder")}
              value={data.giveFeedback}
              onValueChange={(v) => onChange({ giveFeedback: v })}
              rows={2}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="receiveFeedback" className="text-xs">
              {t("receiveFeedback")}
            </Label>
            <DebouncedTextarea
              id="receiveFeedback"
              placeholder={t("receiveFeedbackPlaceholder")}
              value={data.receiveFeedback}
              onValueChange={(v) => onChange({ receiveFeedback: v })}
              rows={2}
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
