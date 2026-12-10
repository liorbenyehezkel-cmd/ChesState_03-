import Link from "next/link";
import { notFound } from "next/navigation";
import { DeveloperProfile } from "@/components/dashboard/DeveloperProfile";
import { InvestFlow } from "@/components/dashboard/InvestFlow";
import { ProjectDescription } from "@/components/dashboard/ProjectDescription";
import { ProjectGallery } from "@/components/dashboard/ProjectGallery";
import { ProjectTabs } from "@/components/dashboard/ProjectTabs";
import { localizeProject } from "@/lib/dashboard/projectCopy";
import { projectBySlug } from "@/lib/dashboard/projects";
import { fundingPercent, money } from "@/lib/dashboard/types";
import { getT } from "@/lib/i18n/dash/server";

// Rendered per request: the page reads the language cookie.
export const dynamic = "force-dynamic";

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const source = projectBySlug(params.slug);
  if (!source) notFound();

  const { locale, t } = getT();
  const project = localizeProject(source, locale);
  const funded = fundingPercent(project);

  const overview = (
    <div className="space-y-6">
      <ProjectDescription description={project.description} story={project.story} />

      <div className="dash-card p-5 sm:p-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="font-sans text-[12px] uppercase tracking-[0.1em] text-cream/45">{t("Raised")}</p>
            <p className="mt-1 font-serif text-[28px] tabular-nums text-cream sm:text-[34px]">
              {money(project.currentAmount)}
            </p>
          </div>
          <div className="text-end">
            <p className="font-sans text-[12px] uppercase tracking-[0.1em] text-cream/45">{t("Target")}</p>
            <p className="mt-1 font-serif text-[28px] tabular-nums text-cream sm:text-[34px]">
              {money(project.targetAmount)}
            </p>
          </div>
        </div>
        <div
          className="mt-5 h-4 overflow-hidden rounded-full bg-cream/10"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={funded}
          aria-label={t("Funding progress")}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold to-cream"
            style={{ width: `${Math.max(2, funded)}%` }}
          />
        </div>
        <p className="mt-3 font-sans text-[14px] text-cream/60">
          {t("{pct}% of the target raised", { pct: funded })}
        </p>
      </div>
    </div>
  );

  return (
    <div className="space-y-12">
      <div className="space-y-6">
        <Link
          href="/dashboard/explore"
          className="inline-flex items-center gap-1.5 font-sans text-[14px] text-cream/50 hover:text-cream"
        >
          <span aria-hidden="true" className="inline-block rtl:-scale-x-100">←</span>
          {t("All projects")}
        </Link>

        <ProjectGallery
          images={[project.image, ...project.gallery]}
          title={project.title}
          city={project.city}
        />

        <div>
          <p className="font-sans text-[12px] uppercase tracking-[0.12em] text-gold/70">
            {project.neighborhood}, {project.city} · {project.propertyType}
          </p>
          <h1 className="mt-2 font-serif text-[34px] leading-tight tracking-[-0.015em] text-cream sm:text-[42px]">
            {project.title}
          </h1>
        </div>

        <ProjectTabs
          tabs={[
            { id: "overview", label: t("Overview"), content: overview },
            {
              id: "developer",
              label: t("About the Developer"),
              content: <DeveloperProfile developer={project.developer} t={t} />,
            },
          ]}
        />
      </div>

      {project.updates.length > 0 && (
        <section className="mx-auto max-w-2xl">
          <h2 className="text-center font-serif text-[26px] text-cream">{t("Project updates")}</h2>
          <ol className="mt-6 space-y-3">
            {project.updates.map((update) => (
              <li
                key={update.id}
                className="rounded-2xl bg-[#E6E9EE] p-5 text-[#0B1D33] shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)]"
              >
                <p className="font-sans text-[12px] tabular-nums text-[#0B1D33]/55">{update.createdAt}</p>
                <p className="mt-1 font-sans text-[17px] font-medium">{update.title}</p>
                <p className="mt-2 font-sans text-[14px] leading-relaxed text-[#0B1D33]/75">
                  {update.body}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="border-t border-cream/10 pt-10">
        <InvestFlow project={project} />
      </section>
    </div>
  );
}
