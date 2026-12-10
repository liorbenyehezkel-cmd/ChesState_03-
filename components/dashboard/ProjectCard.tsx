"use client";

import Link from "next/link";
import { daysLeft, fundingPercent, money, type Project } from "@/lib/dashboard/types";
import { useT } from "@/lib/i18n/dash/useT";
import { cn } from "@/lib/cn";

/** One listing across the full width of the Explore page: photo on one side, facts on the other. */
export function ProjectCard({ project }: { project: Project }) {
  const t = useT();
  const funded = fundingPercent(project);
  const remaining = daysLeft(project.endDate);

  return (
    <Link
      href={`/dashboard/projects/${project.slug}`}
      className="group grid overflow-hidden rounded-3xl border border-cream/10 bg-cream/[0.04] transition duration-300 ease-out hover:-translate-y-0.5 hover:border-cream/25 hover:bg-cream/[0.06] hover:shadow-[0_18px_40px_-24px_rgba(248,246,240,0.28)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
    >
      <ProjectCover
        title={project.title}
        city={project.city}
        image={project.image}
        className="h-56 sm:h-64 md:h-full md:min-h-[300px]"
      />
      <div className="flex flex-col p-5 sm:p-7">
        <p className="font-sans text-[12px] uppercase tracking-[0.1em] text-cream/55">
          {project.neighborhood}, {project.city} · {project.propertyType}
        </p>
        <h2 className="mt-2 font-serif text-[26px] leading-tight tracking-[-0.01em] text-cream sm:text-[30px]">
          {project.title}
        </h2>
        <p className="mt-3 flex-1 font-sans text-[15px] leading-relaxed text-cream/60">
          {project.summary}
        </p>

        <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-cream/10 pt-5">
          <Metric label={t("From")} value={money(project.minStakeUsd)} />
          <Metric label={t("Illustrated yield")} value={`${project.expectedYield}%`} />
          <Metric
            label={t("Time left")}
            value={remaining === 0 ? t("Closed") : t("{n}d", { n: remaining })}
          />
        </dl>

        <div className="mt-5">
          <div className="flex justify-between gap-3 font-sans text-[13px] text-cream/55">
            <span>{t("{pct}% of {target}", { pct: funded, target: money(project.targetAmount) })}</span>
            <span className="text-cream/80 transition group-hover:text-cream">
              {t("View property")} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
            </span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-cream/10">
            <div
              className="h-full rounded-full bg-cream transition-[width] duration-500"
              style={{ width: `${funded}%` }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-sans text-[11px] uppercase tracking-[0.08em] text-cream/40">
        {label}
      </dt>
      <dd className="mt-1 font-sans text-[16px] tabular-nums text-cream">{value}</dd>
    </div>
  );
}

export function ProjectCover({
  title,
  city,
  image,
  className,
}: {
  title: string;
  city: string;
  image?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-navy", className)}>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={`${title}, ${city}`}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-[#081424]/80 via-transparent to-transparent" />
      <p className="absolute bottom-4 start-5 font-sans text-[11px] uppercase tracking-[0.12em] text-gold/90">
        {city}
      </p>
    </div>
  );
}
