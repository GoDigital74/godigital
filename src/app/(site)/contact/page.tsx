import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { SplineHero } from "./SplineHero";

const contactDescription =
  "Contact Go Digital, a D2C digital marketing & Shopify agency in Delhi working with brands in India, US, UK, UAE and Australia. Call or WhatsApp +91 80766 25588, or book a free 30-min strategy call.";

export const metadata: Metadata = {
  title: { absolute: "Contact Go Digital | Book a Free Strategy Call – Digital Marketing Agency Delhi" },
  description: contactDescription,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Go Digital | Book a Free Strategy Call",
    description: contactDescription,
    url: "https://www.godigitalagency.in/contact",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Go Digital | Book a Free Strategy Call",
    description: contactDescription,
    images: ["/og-image.png"],
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://www.godigitalagency.in/contact#webpage",
  url: "https://www.godigitalagency.in/contact",
  name: "Contact Go Digital",
  description: contactDescription,
  about: { "@id": "https://www.godigitalagency.in/#business" },
  mainEntity: {
    "@type": "ProfessionalService",
    "@id": "https://www.godigitalagency.in/#business",
    name: "Go Digital",
    telephone: "+91-8076625588",
    email: "godigital74@gmail.com",
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: "+91-8076625588",
        email: "godigital74@gmail.com",
        areaServed: ["IN", "US", "GB", "AE", "AU"],
        availableLanguage: ["English", "Hindi"],
      },
    ],
    potentialAction: {
      "@type": "ScheduleAction",
      name: "Book a free 30-minute strategy call",
      target: "https://calendly.com/godigital74/30min",
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <ContactClient splineSlot={<SplineHero />} />
    </>
  );
}
