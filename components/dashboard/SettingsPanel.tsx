"use client";

import { sendCustomerService } from "@/lib/dashboard/support";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { PublicLanguageSwitcher } from "@/components/PublicLanguageSwitcher";
import { useT } from "@/lib/i18n/dash/useT";
import { useDashboard } from "@/components/dashboard/DashboardProvider";

const KEY = "chesstate_a11y";

type A11y = {
  text: "default" | "large" | "xlarge";
  contrast: boolean;
  motion: boolean;
  links: boolean;
  spacing: boolean;
  focus: boolean;
  readable: boolean;
};

const defaults: A11y = {
  text: "default",
  contrast: false,
  motion: false,
  links: false,
  spacing: false,
  focus: true,
  readable: false,
};

function apply(prefs: A11y) {
  const root = document.documentElement;
  root.dataset.a11yText = prefs.text;
  root.dataset.a11yContrast = prefs.contrast ? "on" : "off";
  root.dataset.a11yMotion = prefs.motion ? "reduce" : "off";
  root.dataset.a11yLinks = prefs.links ? "on" : "off";
  root.dataset.a11ySpacing = prefs.spacing ? "roomy" : "off";
  root.dataset.a11yFocus = prefs.focus ? "strong" : "off";
  root.dataset.a11yFont = prefs.readable ? "readable" : "off";
}

const TOPIC_LABELS: Record<string, string> = {
  account: "Account",
  payment: "Payments",
  project: "A project",
  access: "Accessibility",
  other: "Something else",
};

export function SettingsPanel() {
  const t = useT();
  const { role, state } = useDashboard();
  const [prefs, setPrefs] = useState<A11y>(defaults);
  const [topic, setTopic] = useState("account");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [notify, setNotify] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) {
        const parsed = { ...defaults, ...(JSON.parse(saved) as A11y) };
        setPrefs(parsed);
        apply(parsed);
        return;
      }
    } catch {
      /* keep defaults */
    }
    apply(defaults);
  }, []);

  function update(next: A11y) {
    setPrefs(next);
    apply(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  async function submitSupport(event: FormEvent) {
    event.preventDefault();
    const tickets = JSON.parse(localStorage.getItem("chesstate_support") ?? "[]") as unknown[];
    tickets.unshift({ topic, message, at: new Date().toISOString(), email: state.profile.email });
    localStorage.setItem("chesstate_support", JSON.stringify(tickets.slice(0, 20)));
    setSending(true);
    setError("");
    const result = await sendCustomerService({
      message: `[${TOPIC_LABELS[topic] ?? topic}] ${message.trim()}`,
      topic,
      profileEmail: state.profile.email,
    });
    setSending(false);
    if (!result.ok) {
      setError(
        result.error === "missing_email"
          ? t("Add your email on the join list first so we can reply.")
          : t("We could not send this to customer service. Please try again."),
      );
      return;
    }
    setSent(true);
    setMessage("");
  }

  return (
    <div className="space-y-10">
      <header>
        <p className="eyebrow text-gold/70">
          {role === "entrepreneur" ? t("Developer desk") : t("Investor desk")}
        </p>
        <h1 className="mt-3 font-serif text-[32px] tracking-[-0.01em] text-cream sm:text-[38px]">
          {t("Settings")}
        </h1>
      </header>

      <section className="space-y-4 rounded-2xl border border-cream/10 p-5 sm:p-6">
        <h2 className="font-serif text-[22px] text-cream">{t("Accessibility")}</h2>
        <p className="font-sans text-[14px] leading-relaxed text-cream/55">
          {t("Built for low vision, motion sensitivity, and easier reading. These sit on top of keyboard access and visible focus, which stay on.")}
        </p>

        <fieldset className="border-0 p-0">
          <legend className="font-sans text-sm text-cream/70">{t("Text size")}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(
              [
                ["default", "Default"],
                ["large", "Large"],
                ["xlarge", "Larger"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => update({ ...prefs, text: value })}
                className={`min-h-[44px] rounded-full px-4 font-sans text-[14px] ${
                  prefs.text === value ? "bg-cream text-navy" : "border border-cream/20 text-cream"
                }`}
              >
                {t(label)}
              </button>
            ))}
          </div>
        </fieldset>

        <Toggle
          label={t("High contrast")}
          help={t("Stronger cream on near-black, for low vision.")}
          checked={prefs.contrast}
          onChange={(contrast) => update({ ...prefs, contrast })}
        />
        <Toggle
          label={t("Readable type")}
          help={t("Switches body text to Verdana, which many low-vision readers find clearer than a thin sans.")}
          checked={prefs.readable}
          onChange={(readable) => update({ ...prefs, readable })}
        />
        <Toggle
          label={t("Roomier spacing")}
          help={t("More line height and space between lines of copy.")}
          checked={prefs.spacing}
          onChange={(spacing) => update({ ...prefs, spacing })}
        />
        <Toggle
          label={t("Underline links")}
          help={t("Links stay obvious without relying on colour alone.")}
          checked={prefs.links}
          onChange={(links) => update({ ...prefs, links })}
        />
        <Toggle
          label={t("Reduce motion")}
          help={t("Turns off chart and page animation. Also respects your system setting.")}
          checked={prefs.motion}
          onChange={(motion) => update({ ...prefs, motion })}
        />
        <Toggle
          label={t("Strong focus ring")}
          help={t("A thick outline on the control you are on, for keyboard and switch users.")}
          checked={prefs.focus}
          onChange={(focus) => update({ ...prefs, focus })}
        />
      </section>

      <section className="space-y-4 rounded-2xl border border-cream/10 p-5 sm:p-6">
        <h2 className="font-serif text-[22px] text-cream">{t("Customer service")}</h2>
        <p className="font-sans text-[14px] text-cream/55">
          {t("Write to us at support@chesstate.com, or send a note here. We aim to reply within two working days, Sunday to Thursday, Gulf time.")}
        </p>
        {sent ? (
          <p className="font-sans text-[15px] text-cream">{t("Received. We will reply to {email}.", { email: state.profile.email })}</p>
        ) : (
          <form onSubmit={submitSupport} className="space-y-3">
            <label className="block font-sans text-sm text-cream/70">
              {t("Topic")}
              <select
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                className="mt-2 min-h-[44px] w-full rounded-full border border-cream/20 bg-[#081424] px-4 text-cream"
              >
                {Object.entries(TOPIC_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {t(label)}
                  </option>
                ))}
              </select>
            </label>
            <label className="block font-sans text-sm text-cream/70">
              {t("Message")}
              <textarea
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={4}
                className="mt-2 w-full rounded-2xl border border-cream/20 bg-cream/[0.04] px-4 py-3 text-cream"
              />
            </label>
            {error && (
            <p role="alert" className="font-sans text-[13px] text-[#F3B0A8]">
            {error}
            </p>
            )}
            <button
              type="submit"
              disabled={sending}
              className="min-h-[44px] rounded-full bg-cream px-6 font-sans text-[15px] font-medium text-navy disabled:opacity-60"
            >
              {sending ? t("Sending…") : t("Send")}
            </button>
          </form>
        )}
      </section>

      <section className="space-y-4 rounded-2xl border border-cream/10 p-5 sm:p-6">
        <h2 className="font-serif text-[22px] text-cream">{t("Preferences")}</h2>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-sans text-[15px] text-cream">{t("Language")}</p>
            <p className="font-sans text-[13px] text-cream/45">{t("Applies across the public site and this platform.")}</p>
          </div>
          <PublicLanguageSwitcher tone="light" />
        </div>
        <Toggle
          label={t("Email updates")}
          help={t("Project news and account messages. You can turn this off any time.")}
          checked={notify}
          onChange={setNotify}
        />
        <p className="font-sans text-[13px] leading-relaxed text-cream/40">
          {t("This preview keeps your balance, stakes, and settings on this device only. Nothing is sold. ChesState does not offer the product in the United States.")}{" "}
          <Link href="/legal/privacy" className="underline underline-offset-2">
            {t("Privacy")}
          </Link>
          {" · "}
          <Link href="/legal/terms" className="underline underline-offset-2">
            {t("Terms")}
          </Link>
          {" · "}
          <Link href="/admin/registrants" className="underline underline-offset-2">
            Registrants SQL
          </Link>
        </p>
      </section>
    </div>
  );
}

function Toggle({
  label,
  help,
  checked,
  onChange,
}: {
  label: string;
  help: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <label className="flex min-h-[44px] cursor-pointer items-start justify-between gap-4 py-1">
      <span>
        <span className="block font-sans text-[15px] text-cream">{label}</span>
        <span className="mt-1 block font-sans text-[13px] leading-relaxed text-cream/45">{help}</span>
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1 h-5 w-5 accent-cream"
      />
    </label>
  );
}
