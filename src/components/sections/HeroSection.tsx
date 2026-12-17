import Image from "next/image";

import heroHeadline from "@/assets/images/hero-headline.svg";
import heroImage from "@/assets/images/hero.jpg";

/**
 * Mobile hero — Figma "Elderly" › iPhone 16 - 1 (node 724:21).
 * Full-screen photo with a 10% black scrim, SVG display headline at the top,
 * supporting line + primary CTA anchored to the bottom.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      tabIndex={-1}
      className="on-dark relative isolate flex min-h-[max(40rem,100svh)] flex-col overflow-hidden bg-black px-6 text-white focus:outline-none"
    >
      {/* Observed by the header to switch from transparent to solid */}
      <div id="top-sentinel" aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-6 w-px" />

      <Image
        src={heroImage}
        alt="A caregiver in a teal uniform embraces a smiling elderly woman on a park bench in warm evening light"
        fill
        preload
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        placeholder="blur"
        className="-z-20 object-cover object-[48.7%_50%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/10" />

      <h1 id="hero-heading" className="pt-[calc(7.25rem+env(safe-area-inset-top))]">
        <Image
          src={heroHeadline}
          alt="Caring for Elders Like Family"
          loading="eager"
          className="h-auto w-[16.03rem] max-w-full"
        />
      </h1>

      <div className="mt-auto flex w-full max-w-[20.75rem] flex-col items-start gap-3 pt-10 pb-[max(5.375rem,env(safe-area-inset-bottom))]">
        <p className="font-sans text-[1.25rem] leading-[1.2] tracking-[-0.135px] text-white">
          Compassionate elderly care and recovery support at home.
        </p>
        {/* 40px visual height per design; the ::after extends the tap target to 48px */}
        <a
          href="#contact"
          className="relative inline-flex h-10 items-center justify-center rounded-[0.4545rem] bg-brand-700 px-[0.909rem] font-sans text-[0.909rem] leading-[1.0909rem] font-medium whitespace-nowrap text-white transition-colors duration-200 after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] hover:bg-brand-800 active:bg-brand-900"
        >
          Start Your Journey
        </a>
      </div>
    </section>
  );
}
