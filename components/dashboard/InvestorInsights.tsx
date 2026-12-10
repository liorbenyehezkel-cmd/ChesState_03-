"use client";

import { useId, useState } from "react";
import { money, type Project } from "@/lib/dashboard/types";
import { useT } from "@/lib/i18n/dash/useT";
import { cn } from "@/lib/cn";

/*
 * Investor insights: hidden behind one full-width button until opened.
 * Every number here is an illustration built from the sample listing,
 * not market data. Swap in real figures before launch.
 */

const GOLD = "#E8C97A";
const MINT = "#3EA88C";
const BLUE = "#7BA3C9";
const CREAM = "#F8F6F0";
const PLUM = "#B07CA0";

export function InvestorInsights({ project }: { project: Project }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <section>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-[64px] w-full items-center justify-between gap-4 rounded-2xl border border-gold/30 bg-gold/[0.06] px-5 text-start transition duration-200 hover:border-gold/55 hover:bg-gold/[0.09] sm:px-6"
      >
        <span>
          <span className="block font-serif text-[20px] text-cream sm:text-[22px]">
            {t("Investor insights")}
          </span>
          <span className="mt-0.5 block font-sans text-[13px] text-cream/55">
            {t("Charts on returns, the area, the raise and the risks")}
          </span>
        </span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          className={cn("shrink-0 text-gold transition-transform duration-300", open && "rotate-180")}
        >
          <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div id={panelId} className="mt-4 space-y-4">
          <Calculator project={project} />
          <div className="grid gap-4 md:grid-cols-2">
            <UseOfFunds project={project} />
            <PriceTrend project={project} />
            <Momentum project={project} />
            <RentByType />
          </div>
          <Timeline />
          <div className="grid gap-4 md:grid-cols-2">
            <RiskProfile project={project} />
            <Compare project={project} />
          </div>
          <Nearby />
          <p className="font-sans text-[12px] text-cream/45">
            {t("All figures in this section are illustrative. Real estate can lose value and raises can miss their dates.")}
          </p>
        </div>
      )}
    </section>
  );
}

function Card({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="dash-card p-5">
      <h3 className="font-serif text-[19px] text-cream">{title}</h3>
      {sub ? <p className="mt-1 font-sans text-[13px] text-cream/55">{sub}</p> : null}
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Legend({ items }: { items: Array<[string, string]> }) {
  return (
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-sans text-[12px] text-cream/65">
      {items.map(([label, color]) => (
        <span key={label} className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: color }} />
          {label}
        </span>
      ))}
    </div>
  );
}

function LineChart({
  labels,
  series,
  format,
}: {
  labels: string[];
  series: Array<{ name: string; color: string; values: number[] }>;
  format: (value: number) => string;
}) {
  const W = 560;
  const H = 220;
  const L = 52;
  const B = 26;
  const T = 10;
  const R = 12;
  const all = series.flatMap((s) => s.values);
  const max = Math.max(...all) * 1.08;
  const min = Math.min(0, ...all);
  const x = (i: number) => L + (i * (W - L - R)) / Math.max(1, labels.length - 1);
  const y = (v: number) => T + (H - T - B) * (1 - (v - min) / (max - min || 1));
  const ticks = [0, 1, 2, 3].map((k) => min + ((max - min) * k) / 3);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={series.map((s) => s.name).join(", ")}>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="rgba(248,246,240,0.07)" />
          <text x={L - 8} y={y(v) + 4} fill="rgba(248,246,240,0.5)" fontSize="11" textAnchor="end">
            {format(v)}
          </text>
        </g>
      ))}
      {labels.map((label, i) => (
        <text key={label} x={x(i)} y={H - 6} fill="rgba(248,246,240,0.5)" fontSize="11" textAnchor="middle">
          {label}
        </text>
      ))}
      {series.map((s) => (
        <g key={s.name}>
          <polyline
            points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
            fill="none"
            stroke={s.color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {s.values.map((v, i) => (
            <circle key={i} cx={x(i)} cy={y(v)} r="3" fill={s.color}>
              <title>{`${s.name}: ${format(v)}`}</title>
            </circle>
          ))}
        </g>
      ))}
    </svg>
  );
}

function Calculator({ project }: { project: Project }) {
  const t = useT();
  const [amount, setAmount] = useState(500);
  const [years, setYears] = useState(5);
  const rates = [
    { name: t("Cautious"), rate: Math.max(1, project.expectedYield - 3), color: BLUE },
    { name: t("Base"), rate: project.expectedYield, color: GOLD },
    { name: t("Optimistic"), rate: project.expectedYield + 2, color: MINT },
  ];
  const labels = Array.from({ length: years + 1 }, (_, i) => `Y${i}`);
  const series = rates.map((r) => ({
    name: r.name,
    color: r.color,
    values: labels.map((_, i) => Math.round(amount * Math.pow(1 + r.rate / 100, i))),
  }));
  const short = (v: number) => (v >= 1000 ? `$${(v / 1000).toFixed(1)}k` : `$${Math.round(v)}`);

  return (
    <div className="dash-card grid gap-6 p-5 lg:grid-cols-[280px_1fr]">
      <div>
        <h3 className="font-serif text-[20px] text-cream">{t("What if I invest…")}</h3>
        <label className="mt-4 block font-sans text-[13px] text-cream/60">
          {t("Amount")} <span className="ms-1 font-serif text-[22px] text-cream">{money(amount)}</span>
          <input
            type="range"
            min={10}
            max={5000}
            step={10}
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value))}
            className="mt-2 w-full accent-[#E8C97A]"
          />
        </label>
        <label className="mt-3 block font-sans text-[13px] text-cream/60">
          {t("Years held")} <span className="ms-1 font-serif text-[22px] text-cream">{years}</span>
          <input
            type="range"
            min={1}
            max={10}
            value={years}
            onChange={(event) => setYears(Number(event.target.value))}
            className="mt-2 w-full accent-[#E8C97A]"
          />
        </label>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {series.map((s) => (
            <div key={s.name} className="rounded-xl border border-cream/10 p-2.5">
              <p className="font-sans text-[11px] text-cream/50">{s.name}</p>
              <p className="mt-0.5 font-sans text-[15px] font-medium tabular-nums" style={{ color: s.color }}>
                {money(s.values[s.values.length - 1])}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <LineChart labels={labels} series={series} format={short} />
        <Legend items={series.map((s) => [s.name, s.color])} />
      </div>
    </div>
  );
}

function UseOfFunds({ project }: { project: Project }) {
  const t = useT();
  const parts: Array<[string, number, string]> = [
    [t("Fit-out and finishes"), 52, GOLD],
    [t("Shared floors"), 18, MINT],
    [t("Reserve"), 15, CREAM],
    [t("Fees and legal"), 9, BLUE],
    [t("Marketing and leasing"), 6, PLUM],
  ];
  let offset = 25;
  return (
    <Card title={t("Where the money goes")} sub={t("How the {amount} raise is split.", { amount: money(project.targetAmount) })}>
      <div className="flex flex-wrap items-center gap-6">
        <svg width="150" height="150" viewBox="0 0 42 42" role="img" aria-label={t("Where the money goes")}>
          {parts.map(([label, value, color]) => {
            const circle = (
              <circle
                key={label}
                cx="21"
                cy="21"
                r="15.9"
                fill="none"
                stroke={color}
                strokeWidth="6"
                strokeDasharray={`${value} ${100 - value}`}
                strokeDashoffset={offset}
              />
            );
            offset -= value;
            return circle;
          })}
        </svg>
        <ul className="space-y-1.5 font-sans text-[13px] text-cream/75">
          {parts.map(([label, value, color]) => (
            <li key={label} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: color }} />
              {label} · {value}%
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

function PriceTrend({ project }: { project: Project }) {
  const t = useT();
  const labels = ["2021", "2022", "2023", "2024", "2025", "2026"];
  return (
    <Card title={t("Price per sq ft, area vs city")} sub={t("Average sale price, AED per sq ft.")}>
      <LineChart
        labels={labels}
        format={(v) => Math.round(v).toLocaleString("en-US")}
        series={[
          { name: project.neighborhood, color: GOLD, values: [1250, 1420, 1610, 1790, 1930, 2050] },
          { name: t("{city} average", { city: project.city }), color: BLUE, values: [980, 1100, 1260, 1390, 1490, 1570] },
        ]}
      />
      <Legend items={[[project.neighborhood, GOLD], [t("{city} average", { city: project.city }), BLUE]]} />
    </Card>
  );
}

function Momentum({ project }: { project: Project }) {
  const t = useT();
  const base = [1, 2, 1, 3, 2, 4, 2, 3];
  const scale = Math.max(1, Math.round(project.investorCount / 18));
  const values = base.map((v) => v * scale);
  const max = Math.max(...values);
  return (
    <Card title={t("Raise momentum")} sub={t("New investors per week, last 8 weeks.")}>
      <div className="flex h-[150px] items-end gap-2.5">
        {values.map((v, i) => (
          <div key={i} className="flex h-full flex-1 flex-col justify-end">
            <div
              className="rounded-t-md"
              style={{ height: `${(v / max) * 100}%`, background: GOLD }}
              title={`W${i + 1}: ${v}`}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between font-sans text-[11px] text-cream/50">
        <span>W1</span>
        <span>W8</span>
      </div>
    </Card>
  );
}

function Bars({ rows, color, suffix = "" }: { rows: Array<[string, number]>; color: string; suffix?: string }) {
  const max = Math.max(...rows.map((r) => r[1]));
  return (
    <div className="space-y-3">
      {rows.map(([label, value]) => (
        <div key={label}>
          <div className="flex justify-between font-sans text-[13px] text-cream/85">
            <span>{label}</span>
            <span className="tabular-nums text-cream/60">
              {value}
              {suffix}
            </span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-cream/[0.08]">
            <div className="h-full rounded-full" style={{ width: `${(value / max) * 100}%`, background: color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function RentByType() {
  const t = useT();
  return (
    <Card title={t("Rent in the area")} sub={t("Average yearly rent per unit type, AED thousands.")}>
      <Bars
        color={BLUE}
        suffix="k"
        rows={[
          [t("Studio"), 70],
          [t("1 bed"), 105],
          [t("2 bed"), 160],
          [t("3 bed"), 230],
        ]}
      />
    </Card>
  );
}

function Timeline() {
  const t = useT();
  const steps: Array<[string, string, "done" | "now" | "next"]> = [
    [t("Title search"), "Aug 2026", "done"],
    [t("Fit-out contract"), "Sep 2026", "done"],
    [t("Raise open"), "Dec 2026", "now"],
    [t("Handover"), "Q3 2027", "next"],
    [t("First rent"), "Q4 2027", "next"],
  ];
  return (
    <Card title={t("Project timeline")}>
      <ol className="grid gap-5 sm:grid-cols-5">
        {steps.map(([label, when, state]) => (
          <li key={label} className="flex items-center gap-3 sm:flex-col sm:text-center">
            <span
              className={cn(
                "h-5 w-5 shrink-0 rounded-full border-2",
                state === "done" && "border-mint bg-mint",
                state === "now" && "border-gold bg-gold shadow-[0_0_0_5px_rgba(232,201,122,0.18)]",
                state === "next" && "border-cream/30",
              )}
            />
            <span>
              <span className="block font-sans text-[14px] text-cream">{label}</span>
              <span className={cn("block font-sans text-[12px]", state === "now" ? "text-gold" : "text-cream/50")}>
                {state === "now" ? t("You are here") : when}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </Card>
  );
}

function RiskProfile({ project }: { project: Project }) {
  const t = useT();
  const offPlan = /villa|residential/i.test(project.slug) ? 40 : 25;
  const rows: Array<[string, number, string]> = [
    [t("Construction"), offPlan, MINT],
    [t("Vacancy"), 45, GOLD],
    [t("Liquidity"), 78, "#E0925C"],
    [t("Market price"), 50, GOLD],
  ];
  const level = (v: number) => (v < 35 ? t("Low") : v < 65 ? t("Medium") : t("High"));
  return (
    <Card title={t("Risk profile")} sub={t("Where this project sits on each risk. Shorter is lower.")}>
      <div className="space-y-3">
        {rows.map(([label, value, color]) => (
          <div key={label} className="flex items-center gap-3 font-sans text-[13px]">
            <span className="w-28 shrink-0 text-cream/85">{label}</span>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-cream/[0.08]">
              <div className="h-full rounded-full" style={{ width: `${value}%`, background: color }} />
            </div>
            <span className="w-16 shrink-0 text-end text-cream/60">{level(value)}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function Compare({ project }: { project: Project }) {
  const t = useT();
  return (
    <Card title={t("Compared with other options")} sub={t("Yearly yield, illustrated.")}>
      <Bars
        color={GOLD}
        suffix="%"
        rows={[
          [t("This project"), project.expectedYield],
          [t("UAE bank deposit"), 4],
          [t("UAE average rental yield"), 6.9],
        ]}
      />
    </Card>
  );
}

function Nearby() {
  const t = useT();
  const places: Array<[string, string]> = [
    [t("Metro station"), t("{n} min walk", { n: 6 })],
    [t("Beach"), t("{n} min walk", { n: 9 })],
    [t("Shopping mall"), t("{n} min walk", { n: 5 })],
    [t("Nearest school"), t("{n} min drive", { n: 8 })],
    [t("Hospital"), t("{n} min drive", { n: 10 })],
    [t("Business district"), t("{n} min drive", { n: 25 })],
  ];
  return (
    <Card title={t("What's nearby")}>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {places.map(([label, value]) => (
          <li key={label} className="rounded-2xl border border-cream/10 p-4">
            <p className="font-sans text-[11px] uppercase tracking-[0.08em] text-cream/50">{label}</p>
            <p className="mt-1 font-serif text-[20px] text-cream">{value}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
