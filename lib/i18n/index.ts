"use client";

import { COPY as en } from "./en";
import { COPY as id } from "./id";
import type { Copy as EnCopy } from "./en";
import { useSettings } from "@/lib/store";
import type { UiLang } from "@/lib/types";

/** The English catalog defines the shape; both catalogs must provide every key. */
export type Copy = EnCopy;

const COPIES: Record<UiLang, Copy> = {
  en,
  id: id as unknown as Copy,
};

/** Interface copy for the language the reader chose during onboarding. */
export function useCopy(): Copy {
  return COPIES[useSettings().uiLang];
}
