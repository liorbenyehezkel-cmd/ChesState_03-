"use client";

import { useState } from "react";
import { AvatarMark } from "@/components/dashboard/AvatarMark";
import type { Developer } from "@/lib/dashboard/types";
import { useT } from "@/lib/i18n/dash/useT";

/** Developer block inside the property page: round picture, short text, "More…" for the rest. */
export function DeveloperProfile({ developer }: { developer: Developer }) {
  const t = useT();
  const [open, setOpen] = useState(false);

  const facts = [
    [t("Founded"), String(developer.founded)],
    [t("Headquarters"), developer.headquarters],
    [t("Projects delivered"), String(developer.projectsDelivered)],
    [t("Units delivered"), developer.unitsDelivered.toLocaleString("en-US")],
  ] as const;

  return (
    <section className="dash-card p-5 sm:p-6">
      <p className="font-sans text-[12px] uppercase tracking-[0.12em] text-cream/45">
        {t("About the Developer")}
      </p>
      <div className="mt-4 flex items-start gap-4 sm:gap-5">
        <span className="shrink-0 rounded-full p-1 ring-1 ring-gold/40">
          <AvatarMark
            initials={developer.initials}
            from={developer.from}
            to={developer.to}
            photo={developer.photo}
            size={72}
          />
        </span>
        <div className="min-w-0">
          <p className="font-serif text-[24px] leading-tight text-cream">{developer.name}</p>
          <p className="mt-1 font-sans text-[14px] text-cream/55">{developer.focus}</p>
          <p className="mt-3 max-w-[68ch] font-sans text-[15px] leading-relaxed text-cream/70">
            {developer.bio}
          </p>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="mt-2 font-sans text-[14px] text-cream/70 underline decoration-cream/30 underline-offset-4 hover:text-cream"
          >
            {open ? t("less") : t("more…")}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-5 space-y-5">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {facts.map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-cream/10 px-4 py-3">
                <dt className="font-sans text-[12px] text-cream/45">{label}</dt>
                <dd className="mt-1 font-sans text-[17px] tabular-nums text-cream">{value}</dd>
              </div>
            ))}
          </dl>
          <figure className="rounded-2xl border border-gold/25 bg-gold/[0.05] p-5">
            <figcaption className="font-sans text-[12px] uppercase tracking-[0.12em] text-gold/80">
              {t("Vision")}
            </figcaption>
            <blockquote className="mt-2 font-serif text-[19px] leading-snug text-cream">
              “{developer.vision}”
            </blockquote>
          </figure>
          <p className="font-sans text-[12px] text-cream/40">{t("Sample developer profile")}</p>
        </div>
      )}
    </section>
  );
}
