import { buildEnquiryPayload, validateEnquiry, type EnquiryInput, type EnquiryResult } from "@/lib/enquiry";

/**
 * Static-hosting stand-in for the `submitEnquiry` server action, used by the GitHub Pages build
 * (next.config.ts aliases "@/app/actions/enquiry" to this file when GITHUB_PAGES=true).
 *
 * Static hosting cannot run server code, so the request is POSTed from the visitor's browser to
 * NEXT_PUBLIC_ENQUIRY_ENDPOINT (inlined at build time). That endpoint must accept a cross-origin JSON
 * POST, e.g. a form service or a CRM webhook with CORS enabled. Nothing secret can be sent from here.
 *
 * Without an endpoint the form reports "not-configured", and visitors are told to call or WhatsApp.
 */
export async function submitEnquiry(input: EnquiryInput): Promise<EnquiryResult> {
  const errors = validateEnquiry(input);
  if (Object.keys(errors).length > 0) return { ok: false, reason: "invalid", errors };

  const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;
  if (!endpoint) return { ok: false, reason: "not-configured" };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(buildEnquiryPayload(input)),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return { ok: false, reason: "delivery-failed" };
    return { ok: true, delivered: true };
  } catch {
    return { ok: false, reason: "delivery-failed" };
  }
}
