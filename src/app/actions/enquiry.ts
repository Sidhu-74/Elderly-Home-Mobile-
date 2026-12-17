"use server";

import { buildEnquiryPayload, validateEnquiry, type EnquiryInput, type EnquiryResult } from "@/lib/enquiry";

/**
 * Callback-request integration point.
 *
 * Set ENQUIRY_WEBHOOK_URL (e.g. a CRM, Zapier/Make hook or an internal API) to deliver requests.
 * The payload is JSON: { name, email, phone: "+91XXXXXXXXXX", bestTime, consent, newsletter, source, submittedAt }.
 *
 * Without the variable, development builds log the request and report success (delivered: false)
 * so the UI can be exercised; production builds return "not-configured" and the form tells the
 * visitor to call or WhatsApp instead — no request is ever silently dropped.
 *
 * The GitHub Pages build cannot run server code; it swaps this module for ./enquiry.static.ts
 * (see next.config.ts).
 */
export async function submitEnquiry(input: EnquiryInput): Promise<EnquiryResult> {
  const errors = validateEnquiry(input);
  if (Object.keys(errors).length > 0) return { ok: false, reason: "invalid", errors };

  const payload = buildEnquiryPayload(input);

  const endpoint = process.env.ENQUIRY_WEBHOOK_URL;
  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] ENQUIRY_WEBHOOK_URL not set — request NOT delivered (dev only):", payload);
      return { ok: true, delivered: false };
    }
    return { ok: false, reason: "not-configured" };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.ENQUIRY_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.ENQUIRY_WEBHOOK_TOKEN}` } : {}),
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return { ok: false, reason: "delivery-failed" };
    return { ok: true, delivered: true };
  } catch {
    return { ok: false, reason: "delivery-failed" };
  }
}
