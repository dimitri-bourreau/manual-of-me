"use client";

import { useTranslations } from "next-intl";
import { Separator } from "@/components/ui/separator";
import { ManualData } from "@/features/manual/types";
import { PaletteKey } from "@/features/theme/types";
import { SectionIdentity } from "./section-identity";
import { PhotoUpload } from "./photo-upload";
import { SectionCommunication } from "./section-communication";
import { SectionWorkStyle } from "./section-work-style";
import { SectionFeedback } from "./section-feedback";
import { SectionValues } from "./section-values";
import { SectionStrengths } from "./section-strengths";
import { SectionQuirks } from "./section-quirks";
import { SectionHelp } from "./section-help";
import { ColorPicker } from "./color-picker";

type Props = {
  data: ManualData;
  photo: string;
  onChange: (update: Partial<ManualData>) => void;
  onPhotoChange: (photo: string) => void;
};

export function EditorPanel({ data, photo, onChange, onPhotoChange }: Props) {
  const t = useTranslations("editor");

  return (
    <div className="space-y-1">
      <h2 className="text-lg font-semibold tracking-tight">{t("title")}</h2>
      <p className="text-xs text-muted-foreground">{t("subtitle")}</p>
      <div className="space-y-5 pt-4">
        <SectionIdentity data={data} onChange={onChange} />
        <PhotoUpload
          photo={photo}
          name={data.name}
          onPhotoChange={onPhotoChange}
        />
        <Separator />
        <SectionCommunication data={data} onChange={onChange} />
        <Separator />
        <SectionWorkStyle data={data} onChange={onChange} />
        <Separator />
        <SectionFeedback data={data} onChange={onChange} />
        <Separator />
        <SectionValues data={data} onChange={onChange} />
        <Separator />
        <SectionStrengths data={data} onChange={onChange} />
        <Separator />
        <SectionQuirks data={data} onChange={onChange} />
        <Separator />
        <SectionHelp data={data} onChange={onChange} />
        <Separator />
        <ColorPicker
          value={data.palette}
          onChange={(palette: PaletteKey) => onChange({ palette })}
        />
      </div>
    </div>
  );
}
