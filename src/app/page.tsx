import { Footer } from "@/components/layout/Footer";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { StickyContactBar } from "@/components/layout/StickyContactBar";
import { AboutSection } from "@/components/sections/AboutSection";
import { AppSection } from "@/components/sections/AppSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { contact, SITE_URL } from "@/content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "Elderly Wellness",
  url: SITE_URL,
  telephone: contact.phoneDisplay.replace(/\s/g, ""),
  areaServed: { "@type": "City", name: "Chennai" },
  description: "Compassionate elderly care and recovery support at home.",
};

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-white px-4 py-1 type-label text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:px-4! focus:py-1!"
      >
        Skip to main content
      </a>
      <MobileHeader />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <HowItWorksSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <AppSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
      <StickyContactBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
