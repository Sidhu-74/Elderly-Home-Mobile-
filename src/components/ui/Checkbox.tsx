import { CircleAlert } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  id: string;
  label: ReactNode;
  error?: string;
};

/** Native checkbox (keeps all built-in semantics) with a 44px+ tappable label row. */
export function Checkbox({ id, label, error, required, ...rest }: CheckboxProps) {
  return (
    <div>
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-start gap-3 py-2.5 type-body-lg text-ink">
        <input
          id={id}
          type="checkbox"
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`mt-px size-[1.375rem] shrink-0 cursor-pointer rounded accent-brand-700 ${error ? "outline-2 outline-offset-1 outline-danger" : ""}`}
          {...rest}
        />
        <span>
          {label}
          {required ? (
            <span aria-hidden="true" className="text-danger">
              {" "}
              *
            </span>
          ) : (
            <span className="text-muted"> (optional)</span>
          )}
        </span>
      </label>
      {error ? (
        <p id={`${id}-error`} className="flex items-start gap-1.5 pl-[2.125rem] type-body text-danger">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
