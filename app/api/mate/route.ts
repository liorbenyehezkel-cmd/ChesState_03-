import { NextResponse } from "next/server";
import { isLocale, localeNames, type Locale } from "@/lib/i18n/config";
import { makeT } from "@/lib/i18n/dash";
import { catalog } from "@/lib/dashboard/projects";
import { fundingPercent } from "@/lib/dashboard/types";

/**
 * Mate, the in-platform assistant. With ANTHROPIC_API_KEY set it answers
 * through Claude; without it (or if the call fails) it falls back to a small
 * built-in FAQ so the chat never dead-ends.
 */

type ChatMessage = { role: "user" | "assistant"; content: string };

const MAX_TURNS = 12;
const MAX_CHARS = 2000;

function knowledge() {
  const projects = catalog
    .map(
      (p) =>
        `- ${p.title} (${p.neighborhood}, ${p.city}; ${p.propertyType}). ${p.summary} Target ${p.targetAmount.toLocaleString("en-US")} USD, ${fundingPercent(p)}% raised, minimum stake ${p.minStakeUsd} USD, illustrated yield ${p.expectedYield}% (an illustration, not a forecast). Developer: ${p.developer.name}, ${p.developer.headquarters}, founded ${p.developer.founded}. ${p.description}`,
    )
    .join("\n");

  return `ChesState is a fintech-proptech pilot in the UAE (Dubai and Abu Dhabi) that lets people register interest in fractional stakes in vetted property projects, starting at 9.99 USD.
How it works: an investor picks a project and registers a stake. Payment options shown are credit card, Apple Pay, Google Pay, bank transfer and crypto wallet. Fiat is converted to USDC through on-ramp partners and held in a per-project smart contract escrow. If the raise reaches its target in time, funds are released to the developer; if not, they are refunded automatically to the investor's embedded wallet. No external crypto wallet is needed.
Status: ChesState is in a pilot phase and is NOT yet licensed to accept investment funds in the UAE. Confirming a stake only registers a request; nothing is charged until ChesState is authorised. Listings are samples, not live offers. ChesState is not available in the United States.
Yields, funding bars and prices are illustrative mockups, not forecasts or guarantees. Property can lose value, raises can miss their dates, tenants can leave.
Platform sections: Explore (browse properties), My Portfolio (registered stakes and illustrated value), News (UAE property stories), Community (sample investor room, unlocked after a first purchase), Account (profile and identity verification), Settings (accessibility, language, customer service at support@chesstate.com, replies within two working days, Sunday to Thursday, Gulf time).
Sample projects:
${projects}`;
}

function systemPrompt(locale: Locale, path: string) {
  return `You are Mate, the friendly AI assistant inside the ChesState investor platform.
Answer questions about ChesState, how the platform works, the sample properties, and general real-estate concepts in plain language.
Rules:
- Reply in ${localeNames[locale]} unless the user clearly writes in another language; then match the user.
- Keep answers short: two to five sentences, or a few short bullet points.
- You are not a financial adviser. Never tell someone to buy, sell, or how much to invest. You can explain facts and trade-offs.
- Never promise returns. Call yields "illustrated" and remind that they are not forecasts when you mention them.
- Be clear that ChesState is a pilot and not yet licensed to accept funds when that matters.
- If you do not know, say so and suggest customer service in Settings.
- Do not use the em dash character.
The user is currently on the page: ${path || "/dashboard"}.

Knowledge:
${knowledge()}`;
}

function fallback(question: string, locale: Locale) {
  const t = makeT(locale);
  const q = question.toLowerCase();
  const has = (...words: string[]) => words.some((word) => q.includes(word));

  if (has("crypto", "usdc", "wallet", "محفظة", "cripto", "portefeuille", "billetera"))
    return t("You can choose Crypto Wallet at checkout. Card, Apple Pay, Google Pay and bank transfers are converted to USDC and held in the project's smart contract escrow, so you never need your own crypto wallet.");
  if (has("refund", "miss", "fail", "target", "استرد", "هدف", "reembolso", "objetivo", "rembours", "objectif"))
    return t("If a raise does not reach its target in time, the smart contract refunds every investor automatically. If it does reach the target, the funds are released to the developer.");
  if (has("pay", "card", "apple", "google", "bank", "دفع", "بطاقة", "pago", "tarjeta", "paiement", "carte"))
    return t("At checkout you can pick Credit Card, Apple Pay, Google Pay, Bank Transfer or Crypto Wallet. In the pilot, confirming only registers a request and nothing is charged yet.");
  if (has("9.99", "minimum", "how much", "start", "الحد", "mínimo", "minimum"))
    return t("Stakes start from $9.99. Pick a property on Explore, enter an amount and confirm to register your request.");
  if (has("yield", "return", "profit", "عائد", "rentab", "rendement"))
    return t("The yields shown are illustrations based on historical UAE data, not forecasts or guarantees. Property values can fall and raises can miss their dates.");
  if (has("licen", "legal", "regulat", "safe", "ترخيص", "licencia", "licence", "vara"))
    return t("ChesState is in a pilot phase and is not yet licensed to accept investment funds in the UAE. Requests are registered now and only executed after authorisation.");
  if (has("developer", "builder", "مطور", "promotor", "promoteur"))
    return t("Every property page has an About the Developer tab with the company's background, track record and vision.");
  return t("I can help with how ChesState works, the sample properties, payments and refunds. For anything about your account, write to customer service in Settings.");
}

export async function POST(request: Request) {
  let body: { messages?: ChatMessage[]; locale?: string; path?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const locale: Locale = isLocale(body.locale) ? body.locale : "en";
  const path = typeof body.path === "string" ? body.path.slice(0, 200) : "";
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter(
      (m): m is ChatMessage =>
        (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string",
    )
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  // The API needs the conversation to open with the user.
  while (messages.length && messages[0].role !== "user") messages.shift();
  const last = messages[messages.length - 1];
  if (!last || last.role !== "user" || !last.content.trim()) {
    return NextResponse.json({ error: "empty" }, { status: 400 });
  }

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return NextResponse.json({ reply: fallback(last.content, locale), source: "faq" });
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
        max_tokens: 600,
        system: systemPrompt(locale, path),
        messages,
      }),
    });
    if (!response.ok) throw new Error(`anthropic ${response.status}`);
    const data = (await response.json()) as { content?: Array<{ type: string; text?: string }> };
    const reply = (data.content ?? [])
      .filter((block) => block.type === "text")
      .map((block) => block.text ?? "")
      .join("\n")
      .trim();
    if (!reply) throw new Error("empty reply");
    return NextResponse.json({ reply, source: "ai" });
  } catch (error) {
    console.error("[mate] falling back to FAQ:", error);
    return NextResponse.json({ reply: fallback(last.content, locale), source: "faq" });
  }
}
