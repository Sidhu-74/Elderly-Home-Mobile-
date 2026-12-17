import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import type { Service } from "@/content/site";

type ServiceCardProps = { service: Service; index: number; total: number };

/**
 * Photo-led service card. The text block sits in normal flow over a gradient,
 * so the card grows with its content (200% text zoom never clips).
 */
export function ServiceCard({ service, index, total }: ServiceCardProps) {
  return (
    <article className="on-dark relative isolate flex min-h-[27rem] w-full flex-col justify-end overflow-hidden rounded-card bg-brand-900 text-white">
      <Image
        src={service.image}
        alt={service.imageAlt}
        fill
        sizes="(max-width: 640px) 80vw, 400px"
        className="-z-20 object-cover"
        style={{ objectPosition: service.imagePosition }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(8_59_74/0)_24%,rgb(8_59_74/0.84)_50%,rgb(8_59_74/0.98)_100%)]"
      />
      <p className="absolute top-4 left-4 rounded-full bg-white/92 px-3 py-1 type-label tabular-nums text-ink">
        <span className="sr-only">Service {index + 1} of {total}</span>
        <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      </p>

      <div className="p-5 pt-24">
        <h3 className="type-h4 text-balance-safe">{service.title}</h3>
        <p className="mt-2 type-body text-white/90">{service.description}</p>
        <a
          href={service.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-12 items-center gap-1.5 rounded-xl bg-white px-4 type-button text-ink transition-colors hover:bg-brand-100"
        >
          Explore service
          <span className="sr-only">: {service.title} (opens in a new tab)</span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
