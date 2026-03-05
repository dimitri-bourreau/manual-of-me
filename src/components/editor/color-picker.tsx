"use client";

import { useTranslations } from "next-intl";
import { Palette } from "lucide-react";
import { Label } from "@/components/ui/label";
import { palettes, paletteKeys } from "@/features/theme/palettes";
import { PaletteKey } from "@/features/theme/types";
import { AnimatedSection } from "@/components/common/animated-section";
import { cn } from "@/lib/utils";

type Props = {
  value: PaletteKey;
  onChange: (palette: PaletteKey) => void;
};

export function ColorPicker({ value, onChange }: Props) {
  const t = useTranslations("editor.palette");

  return (
    <AnimatedSection delay={0.4}>
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Palette className="h-4 w-4" />
          {t("title")}
        </div>
        <Label className="text-xs">{t("choose")}</Label>
        <div className="grid grid-cols-4 gap-2">
          {paletteKeys.map((key) => {
            const p = palettes[key];
            return (
              <button
                key={key}
                type="button"
                className={cn(
                  "flex h-10 items-center justify-center rounded-md border-2 text-[10px] font-medium capitalize transition-all",
                  value === key
                    ? "border-primary shadow-sm scale-105"
                    : "border-transparent hover:border-muted-foreground/20"
                )}
                style={{ backgroundColor: p.primary, color: p.text }}
                onClick={() => onChange(key)}
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
