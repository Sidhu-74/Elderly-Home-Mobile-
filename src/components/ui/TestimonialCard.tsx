import { Star } from "lucide-react";

import type { Testimonial } from "@/content/site";

const initials = (name: string) =>
  name
    .replace(/\./g, "")
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/**
 * One review inside the testimonial panel: who said it (with rating) first, then the quote.
 * Leading with the author keeps every slide's structure identical regardless of quote length.
 */
export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { quote, name, context, rating } = testimonial;
  return (
    <figure className="flex w-full flex-col px-5 pt-5 pb-6 min-[415px]:px-6">
      <figcaption className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-100 type-label tracking-[0.02em] text-brand-700"
        >
          {initials(name)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block type-label text-ink">{name}</span>
          <span className="block type-caption text-muted">{context}</span>
        </span>
        <span className="flex shrink-0 gap-0.5 text-star" role="img" aria-label={`Rated ${rating} out of 5`}>
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className="size-3.5" fill={i < rating ? "currentColor" : "none"} aria-hidden="true" />
          ))}
        </span>
      </figcaption>
      <blockquote className="mt-5 type-h3 text-ink">
        <p>{quote}</p>
      </blockquote>
    </figure>
  );
}
