import Image from "next/image";
import { PhoneCall } from "lucide-react";

import howItWorksImage from "@/assets/images/how-it-works.jpg";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/content/site";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      tabIndex={-1}
      className="py-16 focus:outline-none"
    >
      <div className="container-x">
        <SectionHeading
          id="how-heading"
          eyebrow="How it starts"
          title="Care made simple."
          intro="From your first conversation to everyday support, we guide your family through each step of arranging care."
        />

        <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-card bg-brand-100">
          <Image
            src={howItWorksImage}
            alt="A nurse shows care details on a tablet to an elderly woman and her family at home"
            fill
            sizes="(max-width: 640px) 92vw, 600px"
            placeholder="blur"
            className="object-cover object-[45%_40%]"
          />
        </div>

        <ol className="mt-10">
          {steps.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[3rem_1fr] gap-x-4 pb-9 last:pb-0">
              {i < steps.length - 1 ? (
                <span aria-hidden="true" className="absolute top-14 bottom-2 left-6 w-px -translate-x-1/2 bg-brand-300" />
              ) : null}
              <span
                aria-hidden="true"
                className="flex size-12 items-center justify-center rounded-full border-[1.5px] border-brand-700 bg-white type-label tabular-nums text-brand-700"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 pt-2.5">
                <h3 className="type-h4 text-ink hyphens-auto [overflow-wrap:anywhere]">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-1 type-body-lg text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <ButtonLink href="#contact" className="mt-10 w-full">
          <PhoneCall className="size-[1.125rem]" aria-hidden="true" />
          Request a Callback
        </ButtonLink>
      </div>
    </section>
  );
}
