import { LogoMark } from "./LogoMark";

type LogoProps = {
  className?: string;
  markClassName?: string;
  /** Visually hide the wordmark (the accessible name is always "Elderly Wellness"). */
  showWordmark?: boolean;
  wordmarkClassName?: string;
};

export function Logo({ className = "", markClassName = "size-8", showWordmark = true, wordmarkClassName = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className={`shrink-0 ${markClassName}`} />
      <span
        className={
          showWordmark
            ? `font-display text-[1.375rem] leading-none font-medium tracking-[-0.01em] ${wordmarkClassName}`
            : "sr-only"
        }
      >
        Elderly Wellness
      </span>
    </span>
  );
}
