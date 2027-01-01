"use server";

import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { randomInt } from "node:crypto";
import { after } from "next/server";
import nodemailer from "nodemailer";
import { getDict } from "@/lib/i18n";
import { type Lead, type LeadField, type LeadState, leadSchema } from "@/lib/lead";

const MIN_FILL_MS = 2500;
const REF_LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
/** Per external call. Kept short: during an international cut-off requests tend to hang, not fail fast. */
const TIMEOUT_MS = 6000;

/**
 * Contact form handler.
 * 1. Bots: a filled honeypot or a sub-2.5 s submit gets a fake success and is dropped.
 * 2. Validates with zod.
 * 3. POSTs JSON to LEAD_WEBHOOK_URL (our n8n / Make automation).
 * 4. Falls back to an email (Gmail SMTP, then Resend) if the webhook is missing or fails.
 * 5. If every external route fails (e.g. international internet is cut), saves the lead on this server
 *    when LEAD_STORE_DIR is set, and tells the visitor it was saved but the reply may be slower.
 *    Without a store the visitor gets an error: we never report success for a lead we did not keep.
 * 6. After a delivered lead, emails the visitor a confirmation in their language (Gmail only, best effort).
 */
export async function submitLead(prev: LeadState, form: FormData): Promise<LeadState> {
  const attempt = prev.attempt + 1;
  const str = (k: string) => {
    const v = form.get(k);
    return typeof v === "string" ? v : "";
  };

  const values = {
    name: str("name"),
    email: str("email"),
    phone: str("phone"),
    telegram: str("telegram"),
    company: str("company"),
    message: str("message"),
    needs: form.getAll("needs").filter((v): v is string => typeof v === "string"),
  };

  const startedAt = Number(str("startedAt"));
  const tooFast = Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS;
  if (str("website") || tooFast) {
    return { status: "success", attempt };
  }

  const parsed = leadSchema.safeParse({
    ...values,
    model: str("model") || undefined,
    offer: str("offer") || undefined,
    industry: str("industry") || undefined,
    locale: str("locale"),
    page: str("page"),
  });

  const reachable = values.phone.trim() !== "" || values.telegram.trim() !== "";
  if (!parsed.success || !reachable) {
    const errors: Partial<Record<LeadField | "reach", true>> = reachable ? {} : { reach: true };
    for (const issue of parsed.error?.issues ?? []) {
      const key = issue.path[0];
      if (key === "name" || key === "email" || key === "phone" || key === "telegram" || key === "needs" || key === "message") errors[key] = true;
    }
    return { status: "invalid", attempt, errors, values };
  }

  // Short code to match a reply or a call with the submission.
  // Letters only: the Persian font draws Latin digits as Persian ones, so a code with digits would look different on screen and in the email.
  const ref = Array.from({ length: 5 }, () => REF_LETTERS[randomInt(REF_LETTERS.length)]).join("");
  const lead = { ...parsed.data, ref: `BL-${ref}` };

  try {
    await deliver(lead);
    // Runs after the response, so the visitor never waits on (or sees a failure of) the confirmation.
    after(() => sendConfirmation(lead).catch((e) => console.error("[lead] confirmation failed", e)));
    return { status: "success", attempt, ref: lead.ref };
  } catch (err) {
    console.error("[lead] delivery failed", err);
    if (await storeLocally(lead, (err as Error).message)) return { status: "stored", attempt, ref: lead.ref };
    return { status: "error", attempt, values };
  }
}

type RefLead = Lead & { ref: string };

async function deliver(lead: RefLead) {
  const payload = { ...lead, source: "bellonaagency.com", receivedAt: new Date().toISOString() };
  const problems: string[] = [];

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(process.env.LEAD_WEBHOOK_SECRET ? { "x-bellona-secret": process.env.LEAD_WEBHOOK_SECRET } : {}),
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (res.ok) return "webhook";
      problems.push(`webhook responded ${res.status}`);
    } catch (e) {
      problems.push(`webhook error: ${(e as Error).message}`);
    }
  }

  const subject = `New lead ${lead.ref}: ${lead.name}${lead.company ? ` (${lead.company})` : ""} · ${lead.phone || lead.telegram} · ${lead.needs.join(", ")}`;
  const text = () =>
    [
      `Ref: ${lead.ref}`,
      `Name: ${lead.name}`,
      `Email: ${lead.email}`,
      `Phone: ${lead.phone || "-"}`,
      `Telegram: ${lead.telegram ? `${lead.telegram}  https://t.me/${lead.telegram.slice(1)}` : "-"}`,
      `Company: ${lead.company || "-"}`,
      `Needs: ${lead.needs.join(", ")}`,
      `Offer: ${lead.offer || "-"}`,
      `Engagement model: ${lead.model || "-"}`,
      `Industry: ${lead.industry || "-"}`,
      `Language: ${lead.locale}`,
      `Page: ${lead.page || "-"}`,
      "",
      lead.message || "(no message)",
      "",
      problems.length ? `Note: sent by email fallback (${problems.join("; ")})` : "",
    ].join("\n");

  // Gmail SMTP with an app password. Sends from that account to LEAD_TO_EMAIL (default: the same account).
  const gmail = gmailTransport();
  if (gmail) {
    try {
      await gmail.transport.sendMail({
        from: `Bellona website <${gmail.user}>`,
        to: (process.env.LEAD_TO_EMAIL || gmail.user).split(",").map((s) => s.trim()),
        replyTo: lead.email,
        subject,
        text: text(),
      });
      return "gmail";
    } catch (e) {
      problems.push(`gmail error: ${(e as Error).message}`);
    }
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.LEAD_FROM_EMAIL;
  const to = process.env.LEAD_TO_EMAIL;
  if (key && from && to) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({
          from,
          to: to.split(",").map((s) => s.trim()),
          reply_to: lead.email,
          subject,
          text: text(),
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (res.ok) return "email";
      problems.push(`resend responded ${res.status}`);
    } catch (e) {
      problems.push(`resend error: ${(e as Error).message}`);
    }
  }

  if (process.env.NODE_ENV !== "production" && !webhook && !key && !gmail) {
    // Local development without credentials: log instead of failing.
    console.info("[lead] (dev, no transport configured)", payload);
    return "dev-log";
  }

  throw new Error(
    problems.length ? problems.join("; ") : "No lead transport configured (LEAD_WEBHOOK_URL / GMAIL_USER / RESEND_API_KEY)",
  );
}

function gmailTransport() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return null;
  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass: pass.replace(/\s+/g, "") },
    connectionTimeout: TIMEOUT_MS,
    greetingTimeout: TIMEOUT_MS,
    socketTimeout: TIMEOUT_MS,
  });
  return { user, transport };
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** "We got your request" email to the visitor, in their language. Replies go to the team inbox. */
async function sendConfirmation(lead: RefLead) {
  const gmail = gmailTransport();
  if (!gmail) return;
  const form = getDict(lead.locale).contact.form;
  const copy = form.confirmEmail;
  const rtl = lead.locale === "fa";
  const needsText = lead.needs.map((id) => form.needs.find((n) => n.id === id)?.label ?? id).join(rtl ? "، " : ", ");
  const greeting = copy.greeting.replace("{name}", lead.name);

  const text = [
    greeting,
    "",
    copy.body,
    "",
    `${copy.summary}:`,
    `${form.refLabel}: ${lead.ref}`,
    `${copy.needs}: ${needsText}`,
    ...(lead.message ? [`${copy.message}: ${lead.message}`] : []),
    "",
    copy.reply,
    "",
    copy.signoff,
    "bellonaagency.com",
  ].join("\n");

  const p = (s: string, extra = "") => `<p style="margin:0 0 16px;${extra}">${s}</p>`;
  const html = `<div dir="${rtl ? "rtl" : "ltr"}" style="font-family:Tahoma,Arial,sans-serif;font-size:15px;line-height:1.8;text-align:${rtl ? "right" : "left"}">
${p(escapeHtml(greeting))}
${p(escapeHtml(copy.body))}
${p(`<strong>${escapeHtml(copy.summary)}</strong><br>${escapeHtml(form.refLabel)}: <bdi>${lead.ref}</bdi><br>${escapeHtml(copy.needs)}: ${escapeHtml(needsText)}${
    lead.message ? `<br>${escapeHtml(copy.message)}: ${escapeHtml(lead.message).replace(/\n/g, "<br>")}` : ""
  }`)}
${p(escapeHtml(copy.reply))}
${p(`${escapeHtml(copy.signoff)}<br><a href="https://bellonaagency.com">bellonaagency.com</a>`)}
</div>`;

  await gmail.transport.sendMail({
    from: `${rtl ? "بلونا" : "Bellona"} <${gmail.user}>`,
    to: lead.email,
    replyTo: process.env.LEAD_TO_EMAIL?.split(",")[0]?.trim() || gmail.user,
    subject: copy.subject,
    text,
    html,
  });
}

/**
 * Last resort: append the lead to LEAD_STORE_DIR/leads-YYYY-MM.jsonl (one JSON object per line).
 * Only counts as success if the write succeeds. The directory must be on persistent disk
 * (not an ephemeral container filesystem), or saved leads are lost on the next deploy.
 */
async function storeLocally(lead: RefLead, reason: string): Promise<boolean> {
  const dir = process.env.LEAD_STORE_DIR?.trim();
  if (!dir) return false;
  try {
    await mkdir(dir, { recursive: true });
    const file = path.join(dir, `leads-${new Date().toISOString().slice(0, 7)}.jsonl`);
    const record = { ...lead, source: "bellonaagency.com", receivedAt: new Date().toISOString(), delivered: false, reason };
    await appendFile(file, JSON.stringify(record) + "\n", { encoding: "utf8", mode: 0o600 });
    console.warn(`[lead] saved locally in ${file}; not delivered: ${reason}`);
    return true;
  } catch (e) {
    console.error("[lead] local store failed", e);
    return false;
  }
}
