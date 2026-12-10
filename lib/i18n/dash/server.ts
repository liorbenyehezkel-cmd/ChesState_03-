import { getLocale } from "../server";
import { makeT } from "./index";

export function getT() {
  const locale = getLocale();
  return { locale, t: makeT(locale) };
}
