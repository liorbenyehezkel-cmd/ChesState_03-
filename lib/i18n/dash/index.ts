import type { Locale } from "../config";
import { ar } from "./ar";
import { es } from "./es";
import { fr } from "./fr";

/**
 * Platform (dashboard) copy. English text is the key, so a string that has
 * no entry in a language simply falls back to English instead of breaking.
 * `{name}` placeholders are filled from `vars`.
 */
const maps: Partial<Record<Locale, Record<string, string>>> = { ar, es, fr };

export type TVars = Record<string, string | number>;
export type TFn = (text: string, vars?: TVars) => string;

export function translate(locale: Locale, text: string, vars?: TVars) {
  const out = maps[locale]?.[text] ?? text;
  if (!vars) return out;
  return out.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}

export function makeT(locale: Locale): TFn {
  return (text, vars) => translate(locale, text, vars);
}

/** Intl locale tag for numbers and dates. Arabic keeps Latin digits. */
export function intlLocale(locale: Locale) {
  if (locale === "ar") return "ar-AE-u-nu-latn";
  if (locale === "es") return "es-ES";
  if (locale === "fr") return "fr-FR";
  return "en-GB";
}
