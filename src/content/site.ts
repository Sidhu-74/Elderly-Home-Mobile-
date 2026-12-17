/**
 * Elderly Wellness homepage content.
 *
 * Sources:
 *  - "Elderly Home page.pdf" (desktop design reference): all headings, body copy,
 *    statistics, steps, differentiators, blog metadata and footer copy.
 *  - www.theelderlywellness.com (live site): link destinations, the descriptions
 *    for services 2–5 and the three testimonials (verbatim, with attribution).
 *
 * Keep content here; presentation components only read from this module.
 */
import type { StaticImageData } from "next/image";

import serviceElderlyCare from "@/assets/images/service-elderly-care.jpg";
import serviceNurseProcedures from "@/assets/images/service-nurse-procedures.jpg";
import servicePhysiotherapy from "@/assets/images/service-physiotherapy.jpg";
import servicePostOperative from "@/assets/images/service-post-operative.jpg";
import serviceSkilledNursing from "@/assets/images/service-skilled-nursing.jpg";
import blogDignity from "@/assets/images/blog-dignity.jpg";
import blogNriGuide from "@/assets/images/blog-nri-guide.jpg";
import blogPhysiotherapy from "@/assets/images/blog-physiotherapy.jpg";

export const SITE_URL = "https://www.theelderlywellness.com";

export const contact = {
  phoneDisplay: "+91 81226 66490",
  phoneHref: "tel:+918122666490",
  whatsappHref: "https://wa.me/918122666490",
} as const;

/** In-page anchors used by the header, drawer and footer. */
export const navItems = [
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Blogs", href: "#blogs" },
  { label: "Contact Us", href: "#contact" },
] as const;

export type Service = {
  id: string;
  title: string;
  description: string;
  href: string;
  image: StaticImageData;
  imageAlt: string;
  /** object-position for the portrait crop of a landscape photograph */
  imagePosition: string;
};

export const services: Service[] = [
  {
    id: "post-operative",
    title: "Post-Operative & Discharge Care at Home",
    description:
      "Professional care and support after surgery or hospital discharge, helping patients recover safely and comfortably at home.",
    href: `${SITE_URL}/post-operative-discharge-care-at-home/`,
    image: servicePostOperative,
    imageAlt:
      "A caregiver in a teal uniform smiling with an elderly woman seated in a wheelchair at home",
    imagePosition: "50% 30%",
  },
  {
    id: "elderly-care",
    title: "Elderly Care at Home",
    description:
      "Comfortable and compassionate daily care for seniors, helping them stay safe, active and comfortable at home.",
    href: `${SITE_URL}/elderly-care-at-home/`,
    image: serviceElderlyCare,
    imageAlt: "An elderly woman sitting comfortably on a sofa in a bright living room",
    imagePosition: "38% 50%",
  },
  {
    id: "skilled-nursing",
    title: "Critical & Skilled Nursing Support at Home",
    description:
      "Professional nursing support for patients who need regular medical care and special attention at home.",
    href: `${SITE_URL}/critical-skilled-nursing-at-home/`,
    image: serviceSkilledNursing,
    imageAlt: "A nurse reviewing notes on a tablet with an elderly woman at home",
    imagePosition: "62% 50%",
  },
  {
    id: "physiotherapy",
    title: "Physiotherapy & Rehabilitation at Home",
    description:
      "Personalised physiotherapy to improve movement, strength and balance and help patients return to their daily activities.",
    href: `${SITE_URL}/physiotherapy-rehabilitation-at-home/`,
    image: servicePhysiotherapy,
    imageAlt: "A caregiver supporting an elderly man seated on a sofa",
    imagePosition: "55% 50%",
  },
  {
    id: "nurse-procedures",
    title: "Nurse Procedures at Home",
    description:
      "Professional in-home medical procedures like injections, catheter insertion, wound dressing, and sample collection by certified nurses.",
    href: `${SITE_URL}/nurse-procedures-at-home/`,
    image: serviceNurseProcedures,
    imageAlt: "A nurse standing beside an elderly woman seated on a sofa at home",
    imagePosition: "58% 50%",
  },
];

export const steps = [
  {
    title: "Tell Us About Your Care Needs",
    description:
      "Speak with our care team and share the patient's condition, daily routine, care requirements and preferred service.",
  },
  {
    title: "Care Assessment & Plan",
    description:
      "We assess each patient's needs and recommend personalised care, from nursing to physiotherapy.",
  },
  {
    title: "Right Professional, Right Care",
    description: "We match your family with the right care professional based on the patient's needs.",
  },
  {
    title: "Ongoing Care & Family Support",
    description: "We match your loved ones with the right professionals for their care needs.",
  },
] as const;

export const differentiators = [
  { title: "Supportive", description: "A specialist beside every family, from first call to daily care." },
  { title: "Engaging", description: "Clear updates so relatives abroad stay close to what matters." },
  {
    title: "Empathetic",
    description: "Care shaped around dignity, routine, and how your parent actually lives.",
  },
  { title: "Reliable", description: "Vetted caregivers, with a replacement promised within two hours." },
  { title: "Appealing", description: "A calm app experience that families and elders can use without fuss." },
] as const;

export type Testimonial = {
  quote: string;
  name: string;
  context: string;
  rating: number;
};

/** Verbatim from the live homepage ("Patient & Family Proof"). */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Living in the US, I was worried about my mother's post-surgery care in Anna Nagar. Elderly Wellness assigned a professional nurse within hours. Highly recommended!",
    name: "Rajesh K.",
    context: "NRI family, USA",
    rating: 5,
  },
  {
    quote:
      "The physiotherapist came daily to our house in Adyar for my father's stroke rehabilitation. His walking has improved dramatically. The 2-hour replacement promise gave us immense confidence.",
    name: "Sundaram V.",
    context: "Adyar, Chennai",
    rating: 5,
  },
  {
    quote:
      "Transparent pricing with no hidden charges. The care manager sends daily health updates right on the app. Truly a lifesaver for elder care.",
    name: "Anita M.",
    context: "T. Nagar, Chennai",
    rating: 5,
  },
];

export const appLinks = {
  appStore: "https://apps.apple.com/in/app/elderly-care-plus/id6740391242",
  googlePlay: "https://play.google.com/store/apps/details?id=com.elderly.nri",
} as const;

export const appFeatures = ["Explore care services", "View professional details", "Track your bookings"] as const;

export type BlogPost = {
  category: string;
  /** ISO date for <time dateTime> */
  date: string;
  dateLabel: string;
  title: string;
  readTime: string;
  href: string;
  image: StaticImageData;
  imageAlt: string;
};

export const blogPosts: BlogPost[] = [
  {
    category: "Patient Editorial",
    date: "2026-04-25",
    dateLabel: "25 Apr 2026",
    title: "Caring for Parents from Abroad: An NRI Family's Guide to Elder Care in Chennai",
    readTime: "8 min read",
    href: `${SITE_URL}/blogs/nri-family-guide-elder-care-chennai/`,
    image: blogNriGuide,
    imageAlt: "",
  },
  {
    category: "Patient Editorial",
    date: "2026-05-03",
    dateLabel: "03 May 2026",
    title: "Protecting Your Parent's Dignity During Personal Care: A Caregiver's Guide",
    readTime: "12 min read",
    href: `${SITE_URL}/blogs/protecting-parents-dignity-during-personal-care/`,
    image: blogDignity,
    imageAlt: "",
  },
  {
    category: "Patient Editorial",
    date: "2026-05-12",
    dateLabel: "12 May 2026",
    title: "Physiotherapy After Knee or Hip Replacement: A Week-by-Week Guide for Seniors",
    readTime: "15 min read",
    href: `${SITE_URL}/blogs/physiotherapy-after-knee-hip-replacement-seniors-guide/`,
    image: blogPhysiotherapy,
    imageAlt: "",
  },
];

export const blogIndexHref = `${SITE_URL}/blogs/`;

export type SocialLink = { label: string; href: string | null };

export const footerLinks = {
  company: [
    { label: "Careers", href: `${SITE_URL}/careers/`, external: true },
    { label: "Contact Us", href: "#contact", external: false },
    { label: "Blogs", href: blogIndexHref, external: true },
    { label: "Services", href: "#services", external: false },
    {
      label: "Company Brochure",
      href: `${SITE_URL}/assets/elderly_wellness.pdf`,
      external: true,
      note: "PDF",
    },
  ] as const,
  /** YouTube: no channel URL exists in the design or on the live site yet — add it here. */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/elderly__wellness" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100089074061784" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/elderly-wellness-service-pvt-ltd/about/" },
    { label: "YouTube", href: null },
  ] satisfies SocialLink[] as SocialLink[],
};
