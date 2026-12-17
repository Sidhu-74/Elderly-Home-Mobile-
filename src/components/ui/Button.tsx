import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "inverse" | "ghost-light";
type Size = "md" | "lg";

const base =
  "inline-flex select-none items-center justify-center gap-2 rounded-xl text-center type-button transition-[background-color,color,border-color,box-shadow,translate] duration-200 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 disabled:active:translate-y-0";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-700 text-white shadow-[0_1px_0_rgb(255_255_255/0.12)_inset,0_6px_16px_-8px_rgb(8_59_74/0.6)] hover:bg-brand-800 active:bg-brand-900",
  secondary:
    "border-[1.5px] border-brand-700 bg-white text-brand-700 hover:bg-brand-100 active:bg-brand-200",
  inverse: "bg-white text-ink hover:bg-brand-100 active:bg-brand-200",
  "ghost-light":
    "border-[1.5px] border-white/80 text-white hover:bg-white/12 active:bg-white/20",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 px-5 py-3",
  lg: "min-h-14 px-6 py-3.5",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

type CommonProps = { variant?: Variant; size?: Size; children: ReactNode };

/** Anchor styled as a button. External links open in a new tab and say so to screen readers. */
export function ButtonLink({
  variant,
  size,
  className,
  children,
  external = false,
  ...rest
}: CommonProps & ComponentProps<"a"> & { external?: boolean }) {
  return (
    <a
      className={buttonClasses({ variant, size, className })}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

export function Button({ variant, size, className, children, type = "button", ...rest }: CommonProps & ComponentProps<"button">) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
    </button>
  );
}
