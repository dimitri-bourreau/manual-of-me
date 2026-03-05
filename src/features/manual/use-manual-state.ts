"use client";

import { useQueryStates } from "nuqs";
import { manualParsers } from "./parsers";

export function useManualState() {
  return useQueryStates(manualParsers, {
    history: "replace",
    shallow: true,
    throttleMs: 300,
  });
}
