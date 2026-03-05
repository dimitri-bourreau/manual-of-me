"use client";

import { useTranslations } from "next-intl";
import { User } from "lucide-react";
import { Label } from "@/components/ui/label";
import { ManualData } from "@/features/manual/types";
import { AnimatedSection } from "@/components/common/animated-section";
import { DebouncedInput } from "@/components/common/debounced-input";

type Props = {
  data: ManualData;
  onChange: (update: Partial<ManualData>) => void;
};

export function SectionIdentity({ data, onChange }: Props) {
  const t = useTranslations("editor.identity");

  return (
    <AnimatedSection delay={0}>
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <User className="h-4 w-4" />
          {t("title")}
        </div>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-xs">
              {t("name")}
            </Label>
            <DebouncedInput
              id="name"
              placeholder={t("namePlaceholder")}
              value={data.name}
              onValueChange={(v) => onChange({ name: v })}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="role" className="text-xs">
              {t("role")}
            </Label>
            <DebouncedInput
              id="role"
              placeholder={t("rolePlaceholder")}
              value={data.role}
              onValueChange={(v) => onChange({ role: v })}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pronouns" className="text-xs">
              {t("pronouns")}
            </Label>
            <DebouncedInput
              id="pronouns"
              placeholder={t("pronounsPlaceholder")}
              value={data.pronouns}
              onValueChange={(v) => onChange({ pronouns: v })}
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
