"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/features/manual/utils";

type Props = {
  name: string;
  role: string;
  pronouns: string;
  photo: string;
};

export function ManualHeader({ name, role, pronouns, photo }: Props) {
  const displayName = name || "Your Name";

  return (
    <div className="flex items-center gap-4">
      <Avatar className="h-16 w-16 border-2" style={{ borderColor: "var(--manual-accent)" }}>
        <AvatarImage src={photo || undefined} alt={displayName} />
        <AvatarFallback
          className="text-lg font-semibold"
          style={{
            backgroundColor: "var(--manual-accent)",
            color: "var(--manual-text)",
          }}
        >
          {getInitials(displayName)}
        </AvatarFallback>
      </Avatar>
      <div className="space-y-0.5">
        <h2
          className="text-xl font-bold tracking-tight"
          style={{ color: "var(--manual-text)" }}
        >
          {displayName}
        </h2>
        {role && (
          <p
            className="text-sm font-medium"
            style={{ color: "var(--manual-text)", opacity: 0.7 }}
          >
            {role}
          </p>
        )}
        {pronouns && (
          <p
            className="text-xs"
            style={{ color: "var(--manual-text)", opacity: 0.5 }}
          >
            {pronouns}
          </p>
        )}
      </div>
    </div>
  );
}
