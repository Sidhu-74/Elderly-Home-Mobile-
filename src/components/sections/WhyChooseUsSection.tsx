import Image from "next/image";

import whyHands from "@/assets/images/why-hands.jpg";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentiators } from "@/content/site";

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-heading"
      className="on-dark relative isolate overflow-hidden bg-brand-900 pt-16 pb-14 text-white"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[34rem]">
        <Image
          src={whyHands}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[60%_50%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(8_59_74/0.92)_0%,rgb(8_59_74/0.78)_34%,rgb(8_59_74/0.22)_58%,rgb(8_59_74/0.88)_86%,var(--color-brand-900)_100%)]" />
      </div>

      <SectionHeading
        id="why-heading"
        tone="dark"
        align="center"
        eyebrow="Why Elderly Wellness"
        title="Care you can count on."
        intro="We put your loved one's dignity, comfort and individual needs at the centre of their care."
        className="container-x"
      />

      <Carousel label="Why families choose us" tone="dark" focusableTrack className="mt-[15.5rem]" slideClassName="basis-[72%] max-w-[18rem]">
        {differentiators.map((item, i) => (
          <article
            key={item.title}
            className="flex w-full flex-col rounded-card border border-white/15 bg-brand-800/95 p-6 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.6)]"
          >
            <span aria-hidden="true" className="type-label tabular-nums text-secondary">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 type-h4">{item.title}</h3>
            <p className="mt-2 type-body-lg text-white/92">{item.description}</p>
          </article>
        ))}
      </Carousel>
    </section>
  );
}
