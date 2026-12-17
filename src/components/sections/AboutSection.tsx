import Image from "next/image";
import { Heart } from "lucide-react";

import avatar1 from "@/assets/images/avatar-1.jpg";
import avatar2 from "@/assets/images/avatar-2.jpg";
import avatar3 from "@/assets/images/avatar-3.jpg";
import avatar4 from "@/assets/images/avatar-4.jpg";
import carePersonal from "@/assets/images/care-personal.jpg";
import supportAvatar from "@/assets/images/support-avatar.jpg";

const avatars = [avatar1, avatar2, avatar3, avatar4];

/** Who We Are (editorial introduction) + trust composition (500+ families, Care is Personal, 24/7 support). */
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" tabIndex={-1} className="py-16 focus:outline-none">
      <div className="container-x text-center">
        <p className="mb-3 type-label text-brand-700">Who We Are</p>
        <h2 id="about-heading" className="type-h2 text-ink text-balance-safe">
          Growing older should feel like home.
        </h2>
        <span aria-hidden="true" className="mx-auto mt-5 block h-px w-12 bg-brand-300" />
        <p className="mx-auto mt-5 max-w-[22rem] type-h3 text-ink text-balance-safe">
          <em className="text-brand-600">With the right care, every day can feel a little better</em> — bringing comfort,
          dignity and peace of mind to the people you love.
        </p>
      </div>

      <div className="container-x mt-10 grid gap-3">
        {/* 500+ families */}
        <article className="rounded-card bg-brand-100 p-6">
          <p className="type-label text-brand-700">Trusted care · Chennai</p>
          <h3 className="mt-2 type-h3 text-ink">A better way to care for your loved ones.</h3>

          <div className="mt-8 flex -space-x-2.5" aria-hidden="true">
            {avatars.map((src, i) => (
              <Image
                key={i}
                src={src}
                alt=""
                width={40}
                height={40}
                className="size-10 rounded-full object-cover ring-[2.5px] ring-brand-100"
              />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-2">
            <p className="type-display leading-none! text-ink lining-nums">
              500+
            </p>
            <p className="min-w-0 flex-1 basis-[8.5rem] pb-0.5 type-body text-ink">
              Families who trust us to care for the people who matter most.
            </p>
          </div>
        </article>

        {/* Care is Personal */}
        <article className="on-dark relative isolate flex min-h-[25rem] flex-col justify-end overflow-hidden rounded-card bg-brand-900 p-6 text-white">
          <Image
            src={carePersonal}
            alt="Close-up of an elderly person's hands resting on a wooden walking cane"
            fill
            sizes="(max-width: 640px) 92vw, 600px"
            placeholder="blur"
            className="-z-20 object-cover object-[50%_35%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(8_59_74/0)_25%,rgb(8_59_74/0.7)_55%,rgb(8_59_74/0.95)_100%)]"
          />
          <h3 className="type-h3">Care is Personal</h3>
          <p className="mt-2 type-body-lg text-white/95">
            Elderly Wellness connects Chennai families with trusted care professionals, combining compassionate home care
            with technology that keeps loved ones connected.
          </p>
        </article>

        {/* Care · Comfort · Connection */}
        <article className="on-dark rounded-card bg-brand-700 p-6 text-white">
          <p className="type-label text-white/85">Care · Comfort · Connection</p>
          <p className="mt-6 type-h3">
            Every person deserves to feel cared for, understood and at home.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/20 pt-5">
            <div className="flex shrink-0 -space-x-2" aria-hidden="true">
              <Image
                src={supportAvatar}
                alt=""
                width={48}
                height={48}
                className="size-12 rounded-full object-cover ring-2 ring-brand-700"
              />
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand-100 text-ink ring-2 ring-brand-700">
                <Heart className="size-5" />
              </span>
            </div>
            <p className="min-w-0 flex-1 basis-[9rem] type-body text-white">
              24/7 customer support, wherever life takes you.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
