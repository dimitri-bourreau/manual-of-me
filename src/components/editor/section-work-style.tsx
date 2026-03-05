"use client";

import { useTranslations } from "next-intl";
import { Clock } from "lucide-react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ManualData } from "@/features/manual/types";
import { peakHoursKeys, collaborationKeys } from "@/features/manual/constants";
import { AnimatedSection } from "@/components/common/animated-section";
import { DebouncedTextarea } from "@/components/common/debounced-textarea";

type Props = {
  data: ManualData;
  onChange: (update: Partial<ManualData>) => void;
};

export function SectionWorkStyle({ data, onChange }: Props) {
  const t = useTranslations("editor.workStyle");

  return (
    <AnimatedSection delay={0.1}>
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Clock className="h-4 w-4" />
          {t("title")}
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">{t("peakHours")}</Label>
            <RadioGroup
              value={data.peakHours}
              onValueChange={(v) => onChange({ peakHours: v })}
              className="grid grid-cols-2 gap-2"
            >
              {peakHoursKeys.map((key) => (
                <Label
                  key={key}
                  htmlFor={`ph-${key}`}
                  className="flex cursor-pointer items-center gap-2 rounded-md border p-2.5 text-xs transition-colors hover:bg-muted/50 has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-primary/5"
                >
                  <RadioGroupItem value={key} id={`ph-${key}`} />
                  {t(`peakOptions.${key}`)}
                </Label>
              ))}
            </RadioGroup>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="deepWork" className="text-xs">
              {t("deepWorkNeeds")}
            </Label>
            <DebouncedTextarea
              id="deepWork"
              placeholder={t("deepWorkPlaceholder")}
              value={data.deepWorkNeeds}
              onValueChange={(v) => onChange({ deepWorkNeeds: v })}
              rows={2}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">{t("collaborationStyle")}</Label>
            <RadioGroup
              value={data.collaborationStyle}
              onValueChange={(v) => onChange({ collaborationStyle: v })}
              className="grid grid-cols-2 gap-2"
            >
              {collaborationKeys.map((key) => (
                <Label
                  key={key}
                  htmlFor={`cs-${key}`}
                  className="flex cursor-pointer items-center gap-2 rounded-md border p-2.5 text-xs transition-colors hover:bg-muted/50 has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-primary/5"
                >
                  <RadioGroupItem value={key} id={`cs-${key}`} />
                  {t(`collaborationOptions.${key}`)}
                </Label>
              ))}
            </RadioGroup>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
