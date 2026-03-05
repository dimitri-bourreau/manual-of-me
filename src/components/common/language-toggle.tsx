"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/features/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const next = locale === "en" ? "fr" : "en";
    router.replace(
      { pathname },
      { locale: next }
    );
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      className="gap-1.5 text-xs font-medium"
      onClick={toggleLocale}
    >
      <Languages className="h-3.5 w-3.5" />
      {locale === "en" ? "FR" : "EN"}
    </Button>
  );
}
