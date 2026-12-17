import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "start" | "center";
  tone?: "light" | "dark";
  /** Heading role. Long, sentence-length titles use H3 so they stay readable on a phone. */
  size?: "h2" | "h3";
  className?: string;
};

/** Eyebrow + serif H2 + optional intro, as used throughout the reference design. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "start",
  tone = "light",
  size = "h2",
  className = "",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={`${align === "center" ? "text-center" : ""} ${className}`}>
      {eyebrow ? (
        <p className={`mb-2 type-label ${dark ? "text-secondary" : "text-brand-700"}`}>{eyebrow}</p>
      ) : null}
      <h2
        id={id}
        className={`${size === "h3" ? "type-h3" : "type-h2"} text-balance-safe ${dark ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-3 max-w-[34rem] type-body-lg ${align === "center" ? "mx-auto" : ""} ${dark ? "text-white" : "text-muted"}`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}
