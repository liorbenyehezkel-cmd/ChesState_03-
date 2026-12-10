"use client";

import { useT } from "@/lib/i18n/dash/useT";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useT();
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <p className="eyebrow text-cream/45">{t("Platform")}</p>
      <h1 className="mt-3 font-serif text-[32px] text-cream">{t("Something went wrong")}</h1>
      <p className="mt-3 font-sans text-[15px] leading-relaxed text-cream/60">
        {t("The page did not load. Try again. Your account and waitlist details are still saved.")}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 min-h-[44px] rounded-full bg-cream px-6 font-sans text-[15px] text-navy"
      >
        {t("Try again")}
      </button>
    </div>
  );
}
