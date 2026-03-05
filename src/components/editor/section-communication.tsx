"use client";

import { useTranslations } from "next-intl";
import { MessageSquare } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ManualData } from "@/features/manual/types";
import { channelKeys, responseTimeKeys, meetingKeys } from "@/features/manual/constants";
import { AnimatedSection } from "@/components/common/animated-section";

type Props = {
  data: ManualData;
  onChange: (update: Partial<ManualData>) => void;
};

export function SectionCommunication({ data, onChange }: Props) {
  const t = useTranslations("editor.communication");

  const toggleChannel = (channel: string) => {
    const channels = data.preferredChannels.includes(channel)
      ? data.preferredChannels.filter((c) => c !== channel)
      : [...data.preferredChannels, channel];
    onChange({ preferredChannels: channels });
  };

  return (
    <AnimatedSection delay={0.05}>
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <MessageSquare className="h-4 w-4" />
          {t("title")}
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs">{t("preferredChannels")}</Label>
            <div className="flex flex-wrap gap-2">
              {channelKeys.map((key) => (
                <Badge
                  key={key}
                  variant={
                    data.preferredChannels.includes(key)
                      ? "default"
                      : "outline"
                  }
                  className="cursor-pointer transition-colors"
                  onClick={() => toggleChannel(key)}
                >
                  {t(`channelOptions.${key}`)}
                </Badge>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-xs">{t("responseTime")}</Label>
            <RadioGroup
              value={data.responseTime}
              onValueChange={(v) => onChange({ responseTime: v })}
              className="grid grid-cols-2 gap-2"
            >
              {responseTimeKeys.map((key) => (
                <Label
                  key={key}
                  htmlFor={`rt-${key}`}
                  className="flex cursor-pointer items-center gap-2 rounded-md border p-2.5 text-xs transition-colors hover:bg-muted/50 has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-primary/5"
                >
                  <RadioGroupItem value={key} id={`rt-${key}`} />
                  {t(`responseOptions.${key}`)}
                </Label>
              ))}
            </RadioGroup>
          </div>
          <div className="space-y-2">
            <Label className="text-xs">{t("meetingPreference")}</Label>
            <RadioGroup
              value={data.meetingPreference}
              onValueChange={(v) => onChange({ meetingPreference: v })}
              className="grid grid-cols-2 gap-2"
            >
              {meetingKeys.map((key) => (
                <Label
                  key={key}
                  htmlFor={`mp-${key}`}
                  className="flex cursor-pointer items-center gap-2 rounded-md border p-2.5 text-xs transition-colors hover:bg-muted/50 has-[button[data-state=checked]]:border-primary has-[button[data-state=checked]]:bg-primary/5"
                >
                  <RadioGroupItem value={key} id={`mp-${key}`} />
                  {t(`meetingOptions.${key}`)}
                </Label>
              ))}
            </RadioGroup>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
