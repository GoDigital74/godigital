import type { Metadata } from "next";
import GrowthSystemsClient from "./GrowthSystemsClient";

export const metadata: Metadata = {
  title: { absolute: "Performance Marketing Agency in Delhi | Meta & Google Ads | Go Digital" },
  description: "Performance marketing agency in Delhi running Meta Ads, Google Ads, SEO and email/WhatsApp marketing for D2C and ecommerce brands, focused on ROAS and profit.",
  alternates: {
    canonical: "https://www.godigitalagency.in/solutions/growth-systems",
  },
  openGraph: {
    title: "Performance Marketing Agency for D2C Brands | Go Digital",
    description: "Performance marketing agency in Delhi running Meta Ads, Google Ads, SEO and email/WhatsApp marketing for D2C and ecommerce brands, focused on ROAS and profit.",
    url: "https://www.godigitalagency.in/solutions/growth-systems",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Performance Marketing Agency for D2C Brands | Go Digital",
    description: "Performance marketing agency in Delhi running Meta Ads, Google Ads, SEO and email/WhatsApp marketing for D2C and ecommerce brands, focused on ROAS and profit.",
    images: ["/og-image.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Performance Marketing for D2C & Ecommerce Brands",
  serviceType: "Performance marketing (Meta Ads, Google Ads, SEO, email and WhatsApp marketing)",
  url: "https://www.godigitalagency.in/solutions/growth-systems",
  description:
    "Full-funnel performance marketing for D2C and ecommerce brands: Meta Ads, Google Ads, SEO and email/WhatsApp marketing, focused on ROAS and profit.",
  provider: {
    "@type": "Organization",
    name: "Go Digital",
    url: "https://www.godigitalagency.in",
  },
  areaServed: ["India", "United States", "United Kingdom", "United Arab Emirates", "Australia"],
};

export default function GrowthSystemsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <GrowthSystemsClient />
    </>
  );
}

