import Image from "next/image";
import { Check } from "lucide-react";

import appBrand from "@/assets/images/app-brand.png";
import appScreen from "@/assets/images/app-screen.png";
import badgeAppStore from "@/assets/images/badge-app-store.png";
import badgeGooglePlay from "@/assets/images/badge-google-play.png";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { appFeatures, appLinks } from "@/content/site";

const stores = [
  { href: appLinks.appStore, image: badgeAppStore, label: "Download on the App Store" },
  { href: appLinks.googlePlay, image: badgeGooglePlay, label: "Get it on Google Play" },
];

export function AppSection() {
  return (
    <section id="app" aria-labelledby="app-heading" className="py-16">
      <div className="container-x">
        <div className="overflow-hidden rounded-[1.5rem] border border-brand-200 bg-surface">
          <div className="px-5 pt-8 pb-7 min-[415px]:px-6">
            <SectionHeading
              id="app-heading"
              eyebrow="The Elderly Wellness app"
              title="Closer, even from afar."
              intro="Keep your loved one's care within reach, with service information and booking updates in one place."
            />
            <ul className="mt-6 space-y-3">
              {appFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-3 type-body-lg text-ink">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-brand-700">
                    <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Download the app">
              {stores.map((store) => (
                <li key={store.href} className="max-w-full">
                  <a
                    href={store.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center rounded-[0.6rem] transition-opacity hover:opacity-85"
                  >
                    <Image src={store.image} alt={`${store.label} (opens in a new tab)`} className="h-auto w-[150px] max-w-full" sizes="150px" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative h-[19rem] overflow-hidden bg-[linear-gradient(160deg,var(--color-brand-100)_0%,var(--color-brand-200)_100%)]">
            <Image
              src={appBrand}
              alt="Elderly — Age meets Assistance"
              className="absolute top-8 left-5 h-auto w-[36%] max-w-[9.5rem]"
              sizes="160px"
            />
            <Image
              src={appScreen}
              alt="The Elderly Wellness app home screen showing care services such as physiotherapy, nursing and geriatric care"
              className="absolute top-8 right-[5%] h-auto w-[46%] max-w-[13.5rem] drop-shadow-[0_24px_30px_rgb(8_59_74/0.25)]"
              sizes="240px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
