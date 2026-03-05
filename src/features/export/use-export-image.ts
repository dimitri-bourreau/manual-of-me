"use client";

import { useCallback, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { generateFilename, triggerDownload } from "./utils";

export function useExportImage(name: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const exportAsImage = useCallback(async () => {
    if (!ref.current) return;
    setIsExporting(true);
    try {
      const computedBg = getComputedStyle(ref.current).backgroundColor;
      const dataUrl = await toPng(ref.current, {
        pixelRatio: 2,
        backgroundColor: computedBg || "#ffffff",
      });
      triggerDownload(dataUrl, generateFilename(name));
    } finally {
      setIsExporting(false);
    }
  }, [name]);

  return { ref, exportAsImage, isExporting };
}
