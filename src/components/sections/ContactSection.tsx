import Image from "next/image";
import { Phone } from "lucide-react";

import contactImage from "@/assets/images/contact.jpg";
import { buttonClasses } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { contact } from "@/content/site";

import { ContactForm } from "./ContactForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      tabIndex={-1}
      className="bg-surface pt-16 pb-16 focus:outline-none"
    >
      <div className="container-x">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact Us"
          title="Better Care Begins Here."
          intro="Tell us a little about your needs. Our Chennai care team will help you explore the right support for your loved one."
        />

        <div className="relative mt-8 aspect-[5/3] overflow-hidden rounded-t-card">
          <Image
            src={contactImage}
            alt="A smiling caregiver with her hands on the shoulders of a happy elderly woman"
            fill
            sizes="(max-width: 640px) 92vw, 600px"
            placeholder="blur"
            className="object-cover object-[50%_40%]"
          />
        </div>

        <div className="relative -mt-6 rounded-card bg-white p-5 shadow-[0_24px_48px_-32px_rgb(8_59_74/0.45)] min-[415px]:p-6">
          <h3 className="type-h3 text-ink">Request a free call</h3>
          <p className="mt-1.5 mb-5 type-body text-muted">
            A few details are enough. We&apos;ll reply within one business day.
          </p>
          <ContactForm />

          <div className="mt-8 border-t border-line pt-6" role="group" aria-labelledby="reach-us-heading">
            <h3 id="reach-us-heading" className="text-center type-label text-muted">
              Or choose how to reach us
            </h3>
            <div className="mt-4 grid gap-3">
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "secondary", className: "w-full" })}
              >
                <WhatsAppIcon className="size-5" />
                Chat on WhatsApp
                <span className="sr-only"> (opens WhatsApp)</span>
              </a>
              <a href={contact.phoneHref} className={buttonClasses({ variant: "secondary", className: "w-full" })}>
                <Phone className="size-[1.125rem]" aria-hidden="true" />
                <span>
                  <span className="sr-only">Call </span>
                  {contact.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
