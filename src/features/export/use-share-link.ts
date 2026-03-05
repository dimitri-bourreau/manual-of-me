"use client";

import { useCallback, useState } from "react";
import { compressToEncodedURIComponent } from "lz-string";
import { ManualData } from "@/features/manual/types";

export function useShareLink() {
  const [isCopied, setIsCopied] = useState(false);

  const copyShareLink = useCallback(
    async (data: ManualData) => {
      const nonEmpty = Object.fromEntries(
        Object.entries(data).filter(([, v]) => {
          if (Array.isArray(v)) return v.length > 0;
          return typeof v === "string" && v.trim().length > 0;
        })
      );
      const compressed = compressToEncodedURIComponent(
        JSON.stringify(nonEmpty)
      );
      const url = `${window.location.origin}${window.location.pathname}?d=${compressed}`;
      await navigator.clipboard.writeText(url);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    },
    []
  );

  return { copyShareLink, isCopied };
}
