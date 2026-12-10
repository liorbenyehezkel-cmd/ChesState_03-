"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { PublicLanguageSwitcher } from "@/components/PublicLanguageSwitcher";
import { Logo } from "@/components/ui/Logo";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { MateAssistant } from "@/components/dashboard/MateAssistant";
import { NavIcon, type NavIconName } from "@/components/dashboard/NavIcons";
import { cn } from "@/lib/cn";
import { money, type UserRole } from "@/lib/dashboard/types";
import { useT } from "@/lib/i18n/dash/useT";
import { ToastStack } from "@/components/dashboard/ToastStack";

type NavLink = { href: string; label: string; hint: string; icon: NavIconName };

const investorMain: NavLink[] = [
  { href: "/dashboard/explore", label: "Explore", hint: "Browse properties", icon: "explore" },
  { href: "/dashboard/portfolio", label: "My Portfolio", hint: "Your stakes and value", icon: "portfolio" },
  { href: "/dashboard/news", label: "News", hint: "UAE property stories", icon: "news" },
  { href: "/dashboard/community", label: "Community", hint: "Talk with investors", icon: "community" },
];

const investorAccount: NavLink[] = [
  { href: "/dashboard/account", label: "Account", hint: "Profile and verification", icon: "account" },
  { href: "/dashboard/settings", label: "Settings", hint: "Accessibility and support", icon: "settings" },
];

const developerMain: NavLink[] = [
  { href: "/dashboard/studio", label: "Studio", hint: "Your project desk", icon: "studio" },
  { href: "/dashboard/studio/payout", label: "Payout", hint: "How funds reach you", icon: "payout" },
];

const developerAccount: NavLink[] = [
  { href: "/dashboard/settings", label: "Settings", hint: "Accessibility and support", icon: "settings" },
];

function isActive(href: string, pathname: string) {
  if (href === "/dashboard/explore") {
    return pathname === href || pathname.startsWith("/dashboard/projects");
  }
  if (href === "/dashboard/studio") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const t = useT();
  const { role, state, setRole } = useDashboard();
  const isDeveloper = role === "entrepreneur";
  const main = isDeveloper ? developerMain : investorMain;
  const account = isDeveloper ? developerAccount : investorAccount;

  return (
    <ToastStack>
      <div
        data-role={role}
        className="dashboard-shell flex min-h-screen flex-col overflow-x-clip bg-[#081424] text-cream"
      >
        <header className="sticky top-0 z-30 border-b border-cream/10 bg-[#081424]/90 backdrop-blur-md">
          <div className="flex h-[68px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
            <Link
              href={isDeveloper ? "/dashboard/studio" : "/dashboard/explore"}
              prefetch={false}
            >
              <Logo tone={isDeveloper ? "navy" : "light"} compact />
            </Link>

            <div className="flex items-center gap-2 sm:gap-3">
              <RoleSwitch
                role={role}
                labels={{ investor: t("Investor"), entrepreneur: t("Developer") }}
                ariaLabel={t("Active desk")}
                onChange={(next) => {
                  setRole(next);
                  router.push(next === "entrepreneur" ? "/dashboard/studio" : "/dashboard/explore");
                }}
              />
              {isDeveloper ? null : (
                <div className="hidden min-h-[40px] items-center rounded-full border border-cream/15 bg-cream/[0.04] px-4 sm:flex">
                  <span className="font-sans text-[12px] uppercase tracking-[0.08em] text-cream/45">
                    {t("Available")}
                  </span>
                  <span className="ms-3 font-sans text-[15px] tabular-nums text-cream">
                    {money(state.profile.virtualBalanceUsd)}
                  </span>
                </div>
              )}
              <PublicLanguageSwitcher tone="light" compact className="sm:hidden" />
              <PublicLanguageSwitcher tone="light" className="hidden sm:block" />
            </div>
          </div>
        </header>

        <div className="flex min-w-0 flex-1">
          {/* Desktop: a full-height rail pinned to the start edge of the screen. */}
          <aside className="dash-sidebar sticky top-[68px] hidden h-[calc(100vh-68px)] w-[256px] shrink-0 flex-col border-e border-cream/10 bg-[#06101E] px-3 py-5 lg:flex">
            <nav aria-label={t("Platform")} className="flex flex-1 flex-col">
              <ul className="space-y-1">
                {main.map((link) => (
                  <SideLink key={link.href} link={link} active={isActive(link.href, pathname)} t={t} />
                ))}
              </ul>
              <div className="my-4 h-px bg-cream/10" />
              <ul className="space-y-1">
                {account.map((link) => (
                  <SideLink key={link.href} link={link} active={isActive(link.href, pathname)} t={t} />
                ))}
              </ul>
            </nav>
            <p className="px-3 font-sans text-[11px] leading-relaxed text-cream/30">
              {t("Pilot preview. Nothing here is a live offer.")}
            </p>
          </aside>

          <div className="flex min-w-0 flex-1 flex-col">
            {/* Phones and tablets: icon chips that scroll sideways. */}
            <nav aria-label={t("Platform")} className="border-b border-cream/10 px-3 py-3 sm:px-6 lg:hidden">
              <ul className="-mx-1 flex gap-2 overflow-x-auto px-1">
                {[...main, ...account].map((link) => {
                  const active = isActive(link.href, pathname);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full px-4 font-sans text-[15px] transition duration-200",
                          active
                            ? "bg-cream/15 text-cream"
                            : "border border-cream/10 text-cream/60 hover:text-cream",
                        )}
                      >
                        <NavIcon name={link.icon} className="h-[18px] w-[18px]" />
                        {t(link.label)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <main className="mx-auto w-full min-w-0 max-w-[1120px] flex-1 px-3 pb-24 pt-6 sm:px-6 lg:px-10 lg:pt-8">
              {children}
            </main>

            <footer className="mt-auto border-t border-cream/10">
              <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-x-5 gap-y-2 px-3 py-3 sm:px-6 lg:px-10">
                {(
                  [
                    ["/", "Public site"],
                    ["/legal/terms", "Terms"],
                    ["/legal/privacy", "Privacy"],
                    ["/legal/cookies", "Cookies"],
                  ] as const
                ).map(([href, label]) => (
                  <Link
                    key={href}
                    href={href}
                    prefetch={false}
                    className="font-sans text-[12px] text-cream/40 transition hover:text-cream/70"
                  >
                    {t(label)}
                  </Link>
                ))}
              </div>
            </footer>
          </div>
        </div>
      </div>
      {/* Outside the shell so the developer desk's light-theme overrides leave it alone. */}
      <MateAssistant />
    </ToastStack>
  );
}

function SideLink({
  link,
  active,
  t,
}: {
  link: NavLink;
  active: boolean;
  t: (text: string) => string;
}) {
  return (
    <li>
      <Link
        href={link.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 transition duration-200",
          active ? "bg-white/[0.08]" : "hover:bg-white/[0.04]",
        )}
      >
        {active ? (
          <span
            aria-hidden="true"
            className="absolute inset-y-2 start-0 w-[3px] rounded-full bg-gold"
          />
        ) : null}
        <span
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition duration-200",
            active
              ? "border-gold/40 bg-gold/10 text-gold"
              : "border-cream/10 text-cream/55 group-hover:border-cream/20 group-hover:text-cream",
          )}
        >
          <NavIcon name={link.icon} className="h-5 w-5" />
        </span>
        <span className="min-w-0">
          <span
            className={cn(
              "block font-sans text-[16px] leading-tight",
              active ? "text-cream" : "text-cream/75 group-hover:text-cream",
            )}
          >
            {t(link.label)}
          </span>
          <span className="mt-0.5 block truncate font-sans text-[12px] text-cream/40">
            {t(link.hint)}
          </span>
        </span>
      </Link>
    </li>
  );
}

function RoleSwitch({
  role,
  labels,
  ariaLabel,
  onChange,
}: {
  role: UserRole;
  labels: Record<UserRole, string>;
  ariaLabel: string;
  onChange: (role: UserRole) => void;
}) {
  return (
    <div className="flex rounded-full border border-cream/15 p-0.5" role="group" aria-label={ariaLabel}>
      {(["investor", "entrepreneur"] as const).map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => onChange(value)}
          className={cn(
            "min-h-[36px] rounded-full px-2.5 font-sans text-[12px] transition duration-200 sm:px-3 sm:text-[13px]",
            role === value ? "bg-cream text-navy" : "text-cream/60 hover:text-cream",
          )}
        >
          {labels[value]}
        </button>
      ))}
    </div>
  );
}
