"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";

const themes = [
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
  { value: "system", icon: Monitor },
] as const;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="flex items-center gap-0.5 rounded-full border bg-muted/50 p-0.5">
        {themes.map(({ value, icon: Icon }) => (
          <div key={value} className="h-7 w-7 rounded-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-0.5 rounded-full border bg-muted/50 p-0.5">
      {themes.map(({ value, icon: Icon }) => (
        <Button
          key={value}
          variant="ghost"
          size="icon"
          className={`h-7 w-7 rounded-full transition-colors ${
            theme === value
              ? "bg-background shadow-sm"
              : "hover:bg-background/50"
          }`}
          onClick={() => setTheme(value)}
        >
          <Icon className="h-3.5 w-3.5" />
        </Button>
      ))}
    </div>
  );
}
