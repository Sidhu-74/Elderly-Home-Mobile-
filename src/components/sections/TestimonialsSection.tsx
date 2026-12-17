import Image from "next/image";
import { Quote } from "lucide-react";

import testimonialImage from "@/assets/images/testimonial-home-care.jpg";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { testimonials } from "@/content/site";

/**
 * Family Stories — one structured panel:
 *   photo (section visual) → quote badge → swipeable review (author + rating, quote) → pagination footer.
 */
export function TestimonialsSection() {
  return (
    <section id="stories" aria-labelledby="stories-heading" className="bg-surface py-16">
      <div className="container-x">
        <SectionHeading
          id="stories-heading"
          eyebrow="Family Stories"
          align="center"
          title="Experiences from families who have trusted Elderly Wellness with the care of their loved ones."
          size="h3"
        />

        <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-[0_24px_48px_-36px_rgb(8_59_74/0.5)]">
          <div className="relative aspect-[16/10] bg-brand-100">
            <Image
              src={testimonialImage}
              alt="An elderly woman smiles during a video call with her family abroad while a caregiver holds the tablet beside her"
              fill
              sizes="(max-width: 640px) 92vw, 600px"
              placeholder="blur"
              className="object-cover object-[50%_30%]"
            />
            <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 type-label text-ink">
              Home Care
            </span>
          </div>

          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -top-6 right-5 inline-flex size-12 items-center justify-center rounded-full bg-brand-700 text-white shadow-[0_8px_20px_-8px_rgb(8_59_74/0.7)] min-[415px]:right-6"
            >
              <Quote className="size-5" fill="currentColor" strokeWidth={0} />
            </span>

            <Carousel
              label="Family testimonials"
              focusableTrack
              gapClassName="gap-0"
              slideClassName="basis-full"
              trackClassName="[--gutter:0px] pt-5 focus-visible:outline-offset-[-3px] focus-visible:rounded-none"
              controlsClassName="border-t border-line px-5 py-3.5 min-[415px]:px-6"
            >
              {testimonials.map((t) => (
                <TestimonialCard key={t.name} testimonial={t} />
              ))}
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
}
