"use client";

import { useTranslations } from "next-intl";
import { BookUser } from "lucide-react";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { LanguageToggle } from "@/components/common/language-toggle";

export function Header() {
  const t = useTranslations("header");

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <BookUser className="h-5 w-5 text-primary" />
          <span className="text-sm font-semibold tracking-tight">
            {t("title")}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
