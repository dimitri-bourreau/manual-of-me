"use client";

import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/features/i18n/navigation";
import { AnimatedSection } from "@/components/common/animated-section";

export default function MentionsLegalesPage() {
  const t = useTranslations("legal.mentions");
  const tl = useTranslations("legal");

  const sections = ["editor", "hosting", "contact", "cookies", "data"] as const;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <AnimatedSection>
        <Button variant="ghost" size="sm" className="mb-6 gap-1.5 text-xs" asChild>
          <Link href="/">
            <ArrowLeft className="h-3.5 w-3.5" />
            {tl("backToHome")}
          </Link>
        </Button>
        <h1 className="mb-2 text-2xl font-bold tracking-tight">{t("title")}</h1>
        <p className="mb-8 text-xs text-muted-foreground">{t("lastUpdated")}</p>
        <div className="space-y-6">
          {sections.map((section) => (
            <div key={section} className="space-y-2">
              <h2 className="text-sm font-semibold">
                {t(`sections.${section}.title`)}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t(`sections.${section}.content`)}
              </p>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
