"use client";

import { useTranslations } from "next-intl";
import { Zap } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ManualData } from "@/features/manual/types";
import { strengthKeys, growthAreaKeys } from "@/features/manual/constants";
import { AnimatedSection } from "@/components/common/animated-section";

type Props = {
  data: ManualData;
  onChange: (update: Partial<ManualData>) => void;
};

export function SectionStrengths({ data, onChange }: Props) {
  const t = useTranslations("editor.strengths");

  const toggleStrength = (strength: string) => {
    const strengths = data.strengths.includes(strength)
      ? data.strengths.filter((s) => s !== strength)
      : [...data.strengths, strength];
    onChange({ strengths });
  };

  const toggleGrowth = (area: string) => {
    const growthAreas = data.growthAreas.includes(area)
      ? data.growthAreas.filter((a) => a !== area)
      : [...data.growthAreas, area];
    onChange({ growthAreas });
  };

  return (
    <AnimatedSection delay={0.25}>
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Zap className="h-4 w-4" />
          {t("title")}
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">{t("strengths")}</Label>
            <div className="flex flex-wrap gap-2">
              {strengthKeys.map((key) => (
                <Badge
                  key={key}
                  variant={
                    data.strengths.includes(key) ? "default" : "outline"
                  }
                  className="cursor-pointer transition-colors"
                  onClick={() => toggleStrength(key)}
                >
                  {t(`strengthOptions.${key}`)}
                </Badge>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-xs">{t("growthAreas")}</Label>
            <div className="flex flex-wrap gap-2">
              {growthAreaKeys.map((key) => (
                <Badge
                  key={key}
                  variant={
                    data.growthAreas.includes(key) ? "default" : "outline"
                  }
                  className="cursor-pointer transition-colors"
                  onClick={() => toggleGrowth(key)}
                >
                  {t(`growthOptions.${key}`)}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
