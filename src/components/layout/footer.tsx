"use client";

import { useTranslations } from "next-intl";
import { Github, Linkedin, Globe } from "lucide-react";
import { author } from "@/features/legal/constants";
import { Link } from "@/features/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="flex flex-col items-center gap-4 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <div className="flex items-center gap-1.5">
            <span>{t("madeBy")}</span>
            <a
              href={author.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              {author.name}
            </a>
            <div className="flex items-center gap-1.5 ml-2">
              <a
                href={author.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                <Globe className="h-3.5 w-3.5" />
              </a>
              <a
                href={author.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
              <a
                href={author.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/legal/cgv"
              className="transition-colors hover:text-foreground"
            >
              {t("cgv")}
            </Link>
            <span className="text-muted-foreground/50">|</span>
            <Link
              href="/legal/mentions-legales"
              className="transition-colors hover:text-foreground"
            >
              {t("mentions")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
