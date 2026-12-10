"use client";

import { useMemo } from "react";
import { useI18n } from "../provider";
import { makeT } from "./index";

export function useT() {
  const { locale } = useI18n();
  return useMemo(() => makeT(locale), [locale]);
}
