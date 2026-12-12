import type { Metadata } from "next";
import GrowthSystemsClient from "./GrowthSystemsClient";

export const metadata: Metadata = {
  title: { absolute: "Performance Marketing Agency in Delhi | Meta & Google Ads | GoDigital" },
  description: "Performance marketing agency in Delhi running Meta Ads, Google Ads, SEO and email/WhatsApp marketing for D2C and ecommerce brands, focused on ROAS and profit.",
  alternates: {
    canonical: "https://www.godigitalagency.in/solutions/growth-systems",
  },
  openGraph: {
    title: "Growth Systems | GoDigital",
    description: "Performance marketing agency in Delhi running Meta Ads, Google Ads, SEO and email/WhatsApp marketing for D2C and ecommerce brands, focused on ROAS and profit.",
    url: "https://www.godigitalagency.in/solutions/growth-systems",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Growth Systems | GoDigital",
    description: "Performance marketing agency in Delhi running Meta Ads, Google Ads, SEO and email/WhatsApp marketing for D2C and ecommerce brands, focused on ROAS and profit.",
    images: ["/og-image.png"],
  },
};

export default function GrowthSystemsPage() {
  return <GrowthSystemsClient />;
}

