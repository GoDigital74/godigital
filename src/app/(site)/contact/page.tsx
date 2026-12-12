import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { SplineHero } from "./SplineHero";

export const metadata: Metadata = {
  title: { absolute: "Contact GoDigital | Digital Marketing Agency in Delhi" },
  description: "Contact GoDigital, a digital marketing agency in Shahdara, Delhi. Call or WhatsApp +91 80766 25588, email us, or book a free strategy call.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | GoDigital",
    description: "Contact GoDigital, a digital marketing agency in Shahdara, Delhi. Call or WhatsApp +91 80766 25588, email us, or book a free strategy call.",
    url: "https://www.godigitalagency.in/contact",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | GoDigital",
    description: "Contact GoDigital, a digital marketing agency in Shahdara, Delhi. Call or WhatsApp +91 80766 25588, email us, or book a free strategy call.",
    images: ["/og-image.png"],
  },
};

export default function ContactPage() {
  return <ContactClient splineSlot={<SplineHero />} />;
}
