"use client";

import { useTranslations } from "next-intl";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  isExporting: boolean;
  onExport: () => void;
};

export function ExportButton({ isExporting, onExport }: Props) {
  const t = useTranslations("export");

  return (
    <Button
      variant="outline"
      size="sm"
      className="gap-1.5 text-xs"
      onClick={onExport}
      disabled={isExporting}
    >
      {isExporting ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Download className="h-3.5 w-3.5" />
      )}
      {isExporting ? t("downloading") : t("downloadImage")}
    </Button>
  );
}
