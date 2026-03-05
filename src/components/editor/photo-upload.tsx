"use client";

import { useCallback, useRef } from "react";
import { useTranslations } from "next-intl";
import { Camera, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AnimatedSection } from "@/components/common/animated-section";

type Props = {
  photo: string;
  name: string;
  onPhotoChange: (photo: string) => void;
};

export function PhotoUpload({ photo, name, onPhotoChange }: Props) {
  const t = useTranslations("editor.photo");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onloadend = () => {
        onPhotoChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    },
    [onPhotoChange]
  );

  const initials = name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <AnimatedSection delay={0.02}>
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Camera className="h-4 w-4" />
          {t("title")}
        </div>
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={photo || undefined} alt={name} />
            <AvatarFallback className="text-xs">{initials || "?"}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1.5">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="text-xs"
                onClick={() => inputRef.current?.click()}
              >
                {t("upload")}
              </Button>
              {photo && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-muted-foreground"
                  onClick={() => onPhotoChange("")}
                >
                  <X className="mr-1 h-3 w-3" />
                  {t("remove")}
                </Button>
              )}
            </div>
            <p className="text-[10px] text-muted-foreground">{t("notInLink")}</p>
          </div>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </AnimatedSection>
  );
}
