import { AvatarMark } from "@/components/dashboard/AvatarMark";
import type { Developer } from "@/lib/dashboard/types";
import type { TFn } from "@/lib/i18n/dash";

export function DeveloperProfile({ developer, t }: { developer: Developer; t: TFn }) {
  const facts = [
    [t("Founded"), String(developer.founded)],
    [t("Headquarters"), developer.headquarters],
    [t("Projects delivered"), String(developer.projectsDelivered)],
    [t("Units delivered"), developer.unitsDelivered.toLocaleString("en-US")],
  ] as const;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-5">
        <span className="rounded-full p-1 ring-1 ring-gold/40">
          <AvatarMark
            initials={developer.initials}
            from={developer.from}
            to={developer.to}
            photo={developer.photo}
            size={88}
          />
        </span>
        <div className="min-w-0">
          <p className="font-serif text-[28px] leading-tight text-cream">{developer.name}</p>
          <p className="mt-1 font-sans text-[14px] text-cream/55">{developer.focus}</p>
          <p className="mt-2 inline-flex rounded-full border border-cream/15 px-2.5 py-0.5 font-sans text-[11px] uppercase tracking-[0.1em] text-cream/45">
            {t("Sample developer profile")}
          </p>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {facts.map(([label, value]) => (
          <div key={label} className="dash-card px-4 py-3">
            <dt className="font-sans text-[12px] text-cream/45">{label}</dt>
            <dd className="mt-1 font-sans text-[18px] tabular-nums text-cream">{value}</dd>
          </div>
        ))}
      </dl>

      <div>
        <h3 className="font-sans text-[12px] uppercase tracking-[0.12em] text-cream/45">
          {t("About")}
        </h3>
        <p className="mt-2 max-w-[68ch] font-sans text-[16px] leading-relaxed text-cream/70">
          {developer.bio}
        </p>
      </div>

      <figure className="rounded-2xl border border-gold/25 bg-gold/[0.05] p-5 sm:p-6">
        <figcaption className="font-sans text-[12px] uppercase tracking-[0.12em] text-gold/80">
          {t("Vision")}
        </figcaption>
        <blockquote className="mt-2 font-serif text-[20px] leading-snug text-cream sm:text-[22px]">
          “{developer.vision}”
        </blockquote>
      </figure>
    </div>
  );
}
