/** Shared (client + server) model and validation for the callback request form. */

export const bestTimeOptions = ["Anytime", "Morning", "Afternoon", "Evening"] as const;
export type BestTime = (typeof bestTimeOptions)[number];

export type EnquiryInput = {
  name: string;
  email: string;
  /** 10-digit Indian mobile number without the +91 prefix */
  phone: string;
  bestTime: BestTime;
  consent: boolean;
  newsletter: boolean;
};

export type EnquiryField = keyof EnquiryInput;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export type EnquiryResult =
  | { ok: true; delivered: boolean }
  | { ok: false; reason: "invalid"; errors: EnquiryErrors }
  | { ok: false; reason: "not-configured" | "delivery-failed" };

export const emptyEnquiry: EnquiryInput = {
  name: "",
  email: "",
  phone: "",
  bestTime: "Anytime",
  consent: false,
  newsletter: false,
};

export const normalisePhone = (value: string) => value.replace(/[\s-]/g, "").replace(/^(\+?91|0)(?=\d{10}$)/, "");

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = input.name.trim();
  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2) errors.name = "Please enter at least 2 characters.";
  else if (name.length > 80) errors.name = "Please keep your name under 80 characters.";

  const email = input.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Please enter a valid email address, like name@example.com.";
  }

  const phone = normalisePhone(input.phone);
  if (!phone) errors.phone = "Please enter your phone number so we can call you back.";
  else if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = "Please enter a 10-digit Indian mobile number, like 98765 43210.";

  if (!bestTimeOptions.includes(input.bestTime)) errors.bestTime = "Please choose a time to call.";

  if (!input.consent) errors.consent = "Please confirm we may contact you about care services.";
  return errors;
}

/** The JSON body delivered to the enquiry endpoint (server action and static build alike). */
export function buildEnquiryPayload(input: EnquiryInput) {
  return {
    name: input.name.trim(),
    email: input.email.trim() || null,
    phone: `+91${normalisePhone(input.phone)}`,
    bestTime: input.bestTime,
    consent: true,
    newsletter: Boolean(input.newsletter),
    source: "homepage-mobile",
    submittedAt: new Date().toISOString(),
  };
}
