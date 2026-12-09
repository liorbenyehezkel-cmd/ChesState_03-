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
 * selector in LanguageSwitcher.tsx.
 */
export function PublicLanguageSwitcher({
  compact = false,
  className,
}: {
  /** Shows EN/AR/ES/FR instead of full names, for tight mobile bars. */
  compact?: boolean;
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
      triggerClassName="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-full border border-navy/[0.16] bg-navy/[0.04] px-4 font-sans text-[15px] text-navy transition duration-200 ease-out hover:border-navy/30 aria-expanded:border-navy/40 disabled:cursor-wait disabled:opacity-60"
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
