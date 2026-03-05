"use client";

import { useTranslations } from "next-intl";
import { Heart } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ManualData } from "@/features/manual/types";
import { valueKeys } from "@/features/manual/constants";
import { AnimatedSection } from "@/components/common/animated-section";
import { DebouncedTextarea } from "@/components/common/debounced-textarea";

type Props = {
  data: ManualData;
  onChange: (update: Partial<ManualData>) => void;
};

export function SectionValues({ data, onChange }: Props) {
  const t = useTranslations("editor.values");

  const toggleValue = (value: string) => {
    const values = data.values.includes(value)
      ? data.values.filter((v) => v !== value)
      : [...data.values, value];
    onChange({ values });
  };

  return (
    <AnimatedSection delay={0.2}>
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Heart className="h-4 w-4" />
          {t("title")}
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">{t("values")}</Label>
            <div className="flex flex-wrap gap-2">
              {valueKeys.map((key) => (
                <Badge
                  key={key}
                  variant={data.values.includes(key) ? "default" : "outline"}
                  className="cursor-pointer transition-colors"
                  onClick={() => toggleValue(key)}
                >
                  {t(`valueOptions.${key}`)}
                </Badge>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="motivations" className="text-xs">
              {t("motivations")}
            </Label>
            <DebouncedTextarea
              id="motivations"
              placeholder={t("motivationsPlaceholder")}
              value={data.motivations}
              onValueChange={(v) => onChange({ motivations: v })}
              rows={2}
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
