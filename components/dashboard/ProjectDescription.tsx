"use client";

import { useState } from "react";
import { useT } from "@/lib/i18n/dash/useT";

export function ProjectDescription({
  description,
  story,
}: {
  description: string;
  story: string;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <div>
      <p className="max-w-[68ch] font-sans text-[16px] leading-relaxed text-cream/65">{description}</p>
      {open && (
        <p className="mt-3 max-w-[68ch] font-sans text-[16px] leading-relaxed text-cream/75">
          {story}
        </p>
      )}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="mt-2 font-sans text-[14px] text-cream/70 underline decoration-cream/30 underline-offset-4 hover:text-cream"
      >
        {open ? t("less") : t("more…")}
      </button>
    </div>
  );
}
