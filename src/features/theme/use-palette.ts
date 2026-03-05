"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { palettes } from "./palettes";
import { PaletteKey } from "./types";

export function usePaletteStyles(paletteKey: PaletteKey) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  const palette = palettes[paletteKey] ?? palettes.lavender;

  return {
    "--manual-primary": isDark ? palette.darkPrimary : palette.primary,
    "--manual-secondary": isDark ? palette.darkSecondary : palette.secondary,
    "--manual-accent": isDark ? palette.darkAccent : palette.accent,
    "--manual-text": isDark ? palette.darkText : palette.text,
  } as React.CSSProperties;
}
