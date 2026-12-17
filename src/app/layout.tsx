import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";

import { SITE_URL } from "@/content/site";

import "./globals.css";

/** Secondary typeface (design system): body, labels, buttons, captions. 500 is the hero CTA (Figma). */
const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

/** Primary typeface (design system): Display–H3 Regular, H4–H6 Bold. 500 is the logo wordmark. */
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const title = "Elderly Wellness | Compassionate Elderly Care at Home in Chennai";
const description =
  "Compassionate elderly care and recovery support at home in Chennai — post-operative care, skilled nursing, physiotherapy and nurse procedures, arranged by a care team that guides your family at every step.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Elderly Wellness",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Elderly Wellness",
    title,
    description,
    locale: "en_IN",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "A caregiver embracing an elderly woman on a park bench at sunset" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#11657d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${geist.variable}`}>
      <body>{children}</body>
    </html>
  );
}
