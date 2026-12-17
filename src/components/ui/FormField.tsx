import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
};

export const inputClasses = (invalid: boolean) =>
  `block min-h-12 w-full rounded-xl border-[1.5px] bg-white px-4 py-3 type-body-lg text-ink placeholder:text-gray-500 transition-[border-color,box-shadow] duration-150 focus:outline-none focus-visible:outline-none focus:ring-[3px] ${
    invalid
      ? "border-danger focus:border-danger focus:ring-danger/25"
      : "border-field hover:border-ink focus:border-brand-700 focus:ring-brand-700/25"
  }`;

/** Label + control + hint + error. Wire the control with `aria-describedby={describedBy(id, hint, error)}`. */
export function FormField({ id, label, required = false, hint, error, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline gap-1.5 type-label text-ink">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-danger">
            *
          </span>
        ) : (
          <span className="font-normal text-muted">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 type-caption text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 type-body text-danger">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const describedBy = (id: string, hint?: string, error?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;
