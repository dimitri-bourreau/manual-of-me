"use client";

import { forwardRef } from "react";
import { useTranslations } from "next-intl";
import { ManualData } from "@/features/manual/types";
import { usePaletteStyles } from "@/features/theme/use-palette";
import { ManualCard } from "./manual-card";

type Props = {
  data: ManualData;
  photo: string;
};

export const PreviewPanel = forwardRef<HTMLDivElement, Props>(
  function PreviewPanel({ data, photo }, ref) {
    const t = useTranslations("preview");
    const paletteStyles = usePaletteStyles(data.palette);

    return (
      <div className="space-y-2">
        <h2 className="text-lg font-semibold tracking-tight">{t("title")}</h2>
        <ManualCard
          ref={ref}
          data={data}
          photo={photo}
          paletteStyles={paletteStyles}
        />
      </div>
    );
  }
);
