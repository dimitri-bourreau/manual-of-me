"use client";

import { useTranslations } from "next-intl";
import { Link2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  isCopied: boolean;
  onShare: () => void;
};

export function ShareButton({ isCopied, onShare }: Props) {
  const t = useTranslations("export");

  return (
    <Button
      variant="outline"
      size="sm"
      className="gap-1.5 text-xs"
      onClick={onShare}
    >
      {isCopied ? (
        <Check className="h-3.5 w-3.5 text-green-500" />
      ) : (
        <Link2 className="h-3.5 w-3.5" />
      )}
      {isCopied ? t("copied") : t("copyLink")}
    </Button>
  );
}
