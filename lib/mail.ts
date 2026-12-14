import "server-only";
import { site } from "./site";

export type MailAttachment = { filename: string; content: string /* base64 */ };

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export function rowsToHtml(title: string, rows: [string, string][]) {
  const body = rows
    .filter(([, v]) => v && v.trim())
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#666;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("");
  return `<div style="font-family:Arial,sans-serif;max-width:640px"><h2 style="color:#111315;border-bottom:2px solid #B78A52;padding-bottom:8px">${escapeHtml(title)}</h2><table style="border-collapse:collapse;width:100%;font-size:14px">${body}</table><p style="color:#999;font-size:12px;margin-top:24px">Sent from the ${escapeHtml(site.name)} website.</p></div>`;
}

/**
 * Sends a transactional email via the Resend REST API.
 * Returns { ok: false, status: 503 } when not configured, so the UI never reports a fake success.
 */
export async function sendMail({
  subject,
  html,
  replyTo,
  attachments,
}: {
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: MailAttachment[];
}): Promise<{ ok: boolean; status: number; error?: string }> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  const to = process.env.MAIL_TO || site.email;
  if (!key || !from) return { ok: false, status: 503, error: "not_configured" };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], subject, html, reply_to: replyTo, attachments }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text().catch(() => ""));
      return { ok: false, status: 502, error: "send_failed" };
    }
    return { ok: true, status: 200 };
  } catch (e) {
    console.error("Mail send exception", e);
    return { ok: false, status: 502, error: "send_failed" };
  }
}
