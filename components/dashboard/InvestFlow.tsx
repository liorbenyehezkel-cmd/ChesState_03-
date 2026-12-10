"use client";

import { useState, type FormEvent } from "react";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { Button } from "@/components/ui/Button";
import { loadContact } from "@/lib/dashboard/contact";
import { captureAttribution, recordLocalEvent } from "@/lib/attribution";
import { indexIntro, indexNotice } from "@/lib/dashboard/indexCopy";
import { money, type PaymentMethod, type Project } from "@/lib/dashboard/types";
import { useT } from "@/lib/i18n/dash/useT";

const METHODS: ReadonlyArray<readonly [PaymentMethod, string]> = [
  ["card", "Credit Card"],
  ["apple_pay", "Apple Pay"],
  ["google_pay", "Google Pay"],
  ["bank", "Bank Transfer"],
  ["crypto", "Crypto Wallet"],
];

export function InvestFlow({ project }: { project: Project }) {
  const t = useT();
  const { invest } = useDashboard();
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("card");
  const [phase, setPhase] = useState<"form" | "done">("form");
  const [error, setError] = useState("");
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [feedbackSent, setFeedbackSent] = useState(false);

  const numeric = Number(amount);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");

    if (!amount.trim() || !Number.isFinite(numeric) || numeric < project.minStakeUsd) {
      setError(t("Enter at least {amount}.", { amount: money(project.minStakeUsd) }));
      return;
    }

    invest({
      projectId: project.id,
      amountUsd: numeric,
      shareLabel: "Registered request",
      method,
    });

    const contact = loadContact();
    const attribution = captureAttribution();
    const detail = {
      projectId: project.id,
      projectTitle: project.title,
      amountUsd: numeric,
      method,
      phone: contact ? `${contact.dial}${contact.phone}` : null,
      country: contact?.iso ?? null,
      source: attribution.source,
    };

    void fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "investment_request",
        email: contact?.email ?? null,
        detail,
      }),
    });
    recordLocalEvent({
      type: "investment_request",
      email: contact?.email ?? null,
      detail,
    });
    setFeedback("");
    setFeedbackSent(false);
    setPhase("done");
  }

  function handleFeedback(event: FormEvent) {
    event.preventDefault();
    const message = feedback.trim();
    if (!message) return;
    const contact = loadContact();
    const payload = {
      type: "product_feedback",
      email: contact?.email ?? null,
      detail: {
        message: `[Investment feedback] ${message}`,
        projectId: project.id,
        projectTitle: project.title,
        amountUsd: Number.isFinite(numeric) ? numeric : null,
      },
    };
    void fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    recordLocalEvent({
      type: "product_feedback",
      email: contact?.email ?? null,
      detail: payload.detail,
    });
    setFeedbackSent(true);
  }

  return (
    <>
      {phase === "done" && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pilot-thanks"
          className="fixed inset-0 z-[80] overflow-y-auto bg-[#081424]"
        >
          <div className="mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center px-6 py-8 text-center sm:py-12">
            <h2
              id="pilot-thanks"
              className="font-serif text-[34px] leading-[1.08] text-cream sm:text-[52px]"
            >
              {t("Thank You for Choosing to Invest With Us!")}
            </h2>
            <p className="mx-auto mt-5 max-w-[40rem] font-sans text-[16px] leading-relaxed text-cream/80 sm:text-[18px]">
              {t(
                "Our platform is currently in a pilot phase. We are actively gathering our initial group of investors to complete the necessary requirements for official regulatory approval in the UAE.",
              )}
            </p>
            <p className="mx-auto mt-4 max-w-[40rem] font-sans text-[16px] leading-relaxed text-cream sm:text-[18px]">
              {t(
                "Your investment request has been registered! As soon as final authorization is granted, we will fully execute your investment (100%). We will keep you updated every step of the way.",
              )}
            </p>

            <form
              onSubmit={handleFeedback}
              className="mt-7 w-full max-w-[40rem] text-center"
            >
              <label
                htmlFor="product-feedback"
                className="block font-sans text-[15px] leading-relaxed text-cream/85"
              >
                {t("Anything we should improve? Write it here.")}
              </label>
              <textarea
                id="product-feedback"
                rows={4}
                value={feedback}
                onChange={(event) => setFeedback(event.target.value)}
                placeholder={t("A missing feature, something that felt unclear, or any idea for the product or platform…")}
                className="mt-3 w-full resize-y rounded-2xl border border-cream/40 bg-cream px-5 py-3.5 text-start font-sans text-[15px] leading-relaxed text-navy placeholder:text-navy/40 focus:outline-none focus:ring-2 focus:ring-cream/70"
              />
              {feedbackSent ? (
                <p className="mt-4 font-sans text-[15px] text-cream/80">
                  {t("Thank you, we saved your note.")}
                </p>
              ) : (
                <Button
                  type="submit"
                  variant="cream"
                  className="mt-4"
                  disabled={!feedback.trim()}
                >
                  {t("Send suggestion")}
                </Button>
              )}
            </form>

            <button
              type="button"
              onClick={() => {
                setPhase("form");
                setAmount("");
              }}
              className="mt-6 min-h-[48px] rounded-full bg-cream px-8 font-sans text-[15px] font-medium text-navy transition hover:bg-white"
            >
              {t("Close")}
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="dash-card p-5 sm:p-7">
        <p className="eyebrow text-gold/70">{t("Add a stake")}</p>
        <h2 className="mt-2 font-serif text-[26px] text-cream sm:text-[30px]">
          {t("Invest in {title}", { title: project.title })}
        </h2>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <div>
              <label htmlFor="stake-amount" className="block font-sans text-sm text-cream/70">
                {t("Amount")}
              </label>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-sans text-[17px] text-cream/45">
                  $
                </span>
                <input
                  id="stake-amount"
                  type="number"
                  min={project.minStakeUsd}
                  step="0.01"
                  dir="ltr"
                  inputMode="decimal"
                  value={amount}
                  placeholder={String(project.minStakeUsd)}
                  onChange={(event) => setAmount(event.target.value)}
                  className="dash-input min-h-[52px] w-full !pl-9 text-[17px]"
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {[25, 100, 500, 1000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(String(preset))}
                    className={`min-h-[38px] rounded-full border px-4 font-sans text-[13px] transition ${
                      numeric === preset
                        ? "border-cream/45 bg-cream/[0.08] text-cream"
                        : "border-cream/15 text-cream/70 hover:border-cream/35 hover:text-cream"
                    }`}
                  >
                    {money(preset)}
                  </button>
                ))}
              </div>
            </div>

            <fieldset className="border-0 p-0">
              <legend className="font-sans text-sm text-cream/70">{t("Pay with")}</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {METHODS.map(([value, label]) => (
                  <label
                    key={value}
                    className={`flex min-h-[50px] cursor-pointer items-center gap-3 rounded-2xl border px-4 text-[14px] text-cream transition duration-200 ${
                      method === value
                        ? "border-cream/45 bg-cream/[0.08]"
                        : "border-cream/15 hover:border-cream/30"
                    } ${value === "crypto" ? "sm:col-span-2" : ""}`}
                  >
                    <input
                      type="radio"
                      name="method"
                      value={value}
                      checked={method === value}
                      onChange={() => setMethod(value)}
                      className="accent-cream"
                    />
                    {t(label)}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <aside className="rounded-2xl border border-cream/10 bg-[#06101E] p-5">
            <p className="font-sans text-[12px] uppercase tracking-[0.1em] text-cream/45">{t("Summary")}</p>
            <dl className="mt-3 space-y-2.5 font-sans text-[14px]">
              <div className="flex justify-between gap-3">
                <dt className="text-cream/60">{t("You invest")}</dt>
                <dd className="tabular-nums text-cream">
                  {amount.trim() && Number.isFinite(numeric) ? money(numeric) : "-"}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-cream/60">{t("Payment method")}</dt>
                <dd className="text-cream">{t(METHODS.find(([value]) => value === method)?.[1] ?? "")}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-cream/60">{t("Minimum stake")}</dt>
                <dd className="tabular-nums text-cream">{money(project.minStakeUsd)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-cream/60">{t("Illustrated yield")}</dt>
                <dd className="tabular-nums text-cream">{project.expectedYield}%</dd>
              </div>
            </dl>

            <div className="mt-4 flex gap-2.5 rounded-xl border border-[#3EA88C]/20 bg-[#3EA88C]/[0.06] p-3.5">
              <span aria-hidden="true" className="mt-0.5 shrink-0 text-[#3EA88C]">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 7v4M8 5.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
              <p className="font-sans text-[12px] leading-relaxed text-cream/70">
                {method === "crypto"
                  ? t("Send USDC from your own wallet straight into the property's smart contract escrow. Funds are auto-released to the developer when the raise target is met, or auto-refunded to your wallet if it isn't.")
                  : t("Your payment is converted to USDC through our secure on-ramp partners and locked directly into the property's smart contract escrow. Funds are auto-released to the developer when the raise target is met, or auto-refunded to your embedded wallet if it isn't.")}
              </p>
            </div>

            {error && (
              <p role="alert" className="mt-3 font-sans text-[13px] text-[#F3B0A8]">
                {error}
              </p>
            )}

            <Button type="submit" variant="cream" className="mt-5 w-full">
              {amount.trim() && Number.isFinite(numeric)
                ? t("Send {amount}", { amount: money(numeric) })
                : t("Send")}
            </Button>
            <p className="mt-3 font-sans text-[12px] leading-relaxed text-cream/45">
              {t("Confirming registers a request. Nothing is taken until ChesState is authorised to accept it.")}
            </p>

            <button
              type="button"
              aria-expanded={noticeOpen}
              onClick={() => setNoticeOpen((value) => !value)}
              className="mt-3 font-sans text-[12px] text-gold/80 transition hover:text-gold"
            >
              {noticeOpen ? t("Hide important notice") : t("Important notice")}
            </button>
            {noticeOpen ? (
              <div className="mt-3 rounded-xl border border-gold/25 bg-gold/[0.06] p-3.5">
                <p className="font-sans text-[12px] leading-relaxed text-cream/75">{t(indexIntro)}</p>
                <p className="mt-2 font-sans text-[12px] leading-relaxed text-cream/70">{t(indexNotice)}</p>
              </div>
            ) : null}
          </aside>
        </div>
      </form>
    </>
  );
}
