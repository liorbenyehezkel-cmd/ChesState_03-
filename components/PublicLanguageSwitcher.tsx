"use client";

import { isLocale, locales, localeNames, localeShortNames } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";
import { ChevronIcon, SelectMenu } from "@/components/ui/SelectMenu";
import { cn } from "@/lib/cn";

const options = locales.map((option) => ({
  value: option,
  label: localeNames[option],
}));

/**
 * Language selector for the public site only. It copies the look of the
 * Entrepreneurs page dropdowns (Property type, City, Neighbourhood): a soft
 * navy tinted pill that opens a white card list. The platform keeps its own
 * selector in LanguageSwitcher.tsx. The platform header uses this same menu
 * with tone="light".
 */
export function PublicLanguageSwitcher({
  compact = false,
  tone = "navy",
  className,
}: {
  /** Shows EN/AR/ES/FR instead of full names, for tight mobile bars. */
  compact?: boolean;
  /** "light" is the same menu drawn for the dark platform header. */
  tone?: "navy" | "light";
  className?: string;
}) {
  const { locale, setLocale, t, isSwitching } = useI18n();

  return (
    <SelectMenu
      value={locale}
      options={options}
      onChange={(next) => {
        if (isLocale(next) && next !== locale) setLocale(next);
      }}
      disabled={isSwitching}
      ariaLabel={`${t.language.label}: ${localeNames[locale]}`}
      align="end"
      className={className}
      triggerClassName={cn(
        "flex min-h-[44px] cursor-pointer items-center gap-3 rounded-full border px-4 font-sans text-[15px] transition duration-200 ease-out disabled:cursor-wait disabled:opacity-60",
        tone === "navy"
          ? "border-navy/[0.16] bg-navy/[0.04] text-navy hover:border-navy/30 aria-expanded:border-navy/40"
          : "border-cream/15 bg-cream/[0.04] text-cream hover:border-cream/30 aria-expanded:border-cream/40",
      )}
      renderTrigger={(_, open) => (
        <>
          <span>{compact ? localeShortNames[locale] : localeNames[locale]}</span>
          <ChevronIcon
            className={cn(
              "h-3 w-3 shrink-0 opacity-50 transition-transform duration-200",
              open && "rotate-180",
            )}
          />
        </>
      )}
    />
  );
}
