"use client";

import { ChevronDown, CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";

import { submitEnquiry } from "@/app/actions/enquiry";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { describedBy, FormField, inputClasses } from "@/components/ui/FormField";
import { contact } from "@/content/site";
import {
  bestTimeOptions,
  emptyEnquiry,
  validateEnquiry,
  type BestTime,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryInput,
} from "@/lib/enquiry";

type Status = "idle" | "submitting" | "success" | "error";
const fieldOrder: EnquiryField[] = ["name", "email", "phone", "bestTime", "consent"];

export function ContactForm() {
  const [values, setValues] = useState<EnquiryInput>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const update = <K extends EnquiryField>(field: K, value: EnquiryInput[K]) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // After the first submit attempt, re-validate live so errors clear as soon as they're fixed.
    if (attempted) setErrors(validateEnquiry(next));
  };

  const onText = (field: "name" | "email" | "phone") => (e: ChangeEvent<HTMLInputElement>) =>
    update(field, e.target.value);

  const focusFirstError = (errs: EnquiryErrors) => {
    const first = fieldOrder.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    setAttempted(true);
    const errs = validateEnquiry(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      focusFirstError(errs);
      return;
    }
    setStatus("submitting");
    try {
      const result = await submitEnquiry(values);
      if (result.ok) {
        setStatus("success");
      } else if (result.reason === "invalid") {
        setErrors(result.errors);
        setStatus("idle");
        focusFirstError(result.errors);
        return;
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const reset = () => {
    setValues(emptyEnquiry);
    setErrors({});
    setAttempted(false);
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="py-4 text-center focus:outline-none">
        <CircleCheck className="mx-auto size-12 text-brand-700" strokeWidth={1.6} aria-hidden="true" />
        <h3 className="mt-4 type-h3 text-ink">Thank you, we&apos;ll be in touch</h3>
        <p className="mt-2 type-body-lg text-muted">
          Our Chennai care team will call you back within one business day.
        </p>
        <Button variant="secondary" className="mt-6" onClick={reset}>
          Send another request
        </Button>
      </div>
    );
  }

  const submitting = status === "submitting";
  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby="form-required-note" className="space-y-5">
      <p id="form-required-note" className="type-caption text-muted">
        Fields marked <span className="text-danger">*</span> are required.
      </p>

      {attempted && errorCount > 0 ? (
        <p role="alert" className="rounded-xl bg-danger-soft px-4 py-3 type-body text-danger">
          Please check {errorCount === 1 ? "1 field" : `${errorCount} fields`} below.
        </p>
      ) : null}

      <FormField id="name" label="Name" required error={errors.name}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          autoCapitalize="words"
          required
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describedBy("name", undefined, errors.name)}
          value={values.name}
          onChange={onText("name")}
          className={inputClasses(Boolean(errors.name))}
        />
      </FormField>

      <FormField
        id="phone"
        label="Phone number"
        required
        hint="Indian mobile number — we'll call you on this."
        error={errors.phone}
      >
        <div
          className={`${inputClasses(Boolean(errors.phone))} flex items-stretch p-0! focus-within:ring-[3px] ${
            errors.phone ? "focus-within:ring-danger/25" : "focus-within:border-brand-700 focus-within:ring-brand-700/25"
          }`}
        >
          <span className="flex items-center border-r border-line pr-3 pl-4 type-body-lg text-ink" aria-hidden="true">
            +91
          </span>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            required
            maxLength={14}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={`phone-prefix ${describedBy("phone", "hint", errors.phone)}`}
            value={values.phone}
            onChange={onText("phone")}
            className="min-w-0 flex-1 rounded-r-xl bg-transparent px-3 py-3 type-body-lg text-ink focus:outline-none"
          />
          <span id="phone-prefix" className="sr-only">
            Country code +91, India
          </span>
        </div>
      </FormField>

      <FormField id="email" label="Email" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="off"
          spellCheck={false}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy("email", undefined, errors.email)}
          value={values.email}
          onChange={onText("email")}
          className={inputClasses(Boolean(errors.email))}
        />
      </FormField>

      <FormField id="bestTime" label="Best time to call" error={errors.bestTime}>
        <div className="relative">
          <select
            id="bestTime"
            name="bestTime"
            value={values.bestTime}
            onChange={(e) => update("bestTime", e.target.value as BestTime)}
            aria-describedby={describedBy("bestTime", undefined, errors.bestTime)}
            className={`${inputClasses(Boolean(errors.bestTime))} appearance-none pr-11`}
          >
            {bestTimeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-ink"
            aria-hidden="true"
          />
        </div>
      </FormField>

      <fieldset className="space-y-0.5 pt-1">
        <legend className="sr-only">Contact preferences</legend>
        <Checkbox
          id="consent"
          name="consent"
          required
          checked={values.consent}
          onChange={(e) => update("consent", e.target.checked)}
          error={errors.consent}
          label="I agree to be contacted regarding senior care services"
        />
        <Checkbox
          id="newsletter"
          name="newsletter"
          checked={values.newsletter}
          onChange={(e) => update("newsletter", e.target.checked)}
          label="Send me newsletters, health tips, and special offers"
        />
      </fieldset>

      {status === "error" ? (
        <div ref={statusRef} tabIndex={-1} role="alert" className="flex gap-3 rounded-xl bg-danger-soft p-4 type-body text-danger focus:outline-none">
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <p>
            We couldn&apos;t send your request just now. Please try again, or call us on{" "}
            <a href={contact.phoneHref} className="font-bold underline underline-offset-2">
              {contact.phoneDisplay}
            </a>{" "}
            or{" "}
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2">
              chat on WhatsApp
            </a>
            .
          </p>
        </div>
      ) : null}

      <Button type="submit" size="lg" className="w-full" disabled={submitting} aria-disabled={submitting}>
        {submitting ? (
          <>
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
            Sending your request…
          </>
        ) : (
          "Request a Callback"
        )}
      </Button>
      <p className="sr-only" aria-live="polite">
        {submitting ? "Sending your request" : ""}
      </p>
    </form>
  );
}
