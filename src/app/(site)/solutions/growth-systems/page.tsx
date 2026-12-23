import type { Metadata } from "next";
import GrowthSystemsClient from "./GrowthSystemsClient";

export const metadata: Metadata = {
  title: { absolute: "Performance Marketing Agency in Delhi | Meta & Google Ads | Go Digital" },
  description: "Performance marketing agency for D2C and ecommerce brands in India, Dubai/UAE, the UK, US and Australia. Meta Ads, Google Ads, SEO and WhatsApp marketing, focused on ROAS and profit.",
  alternates: {
    canonical: "https://www.godigitalagency.in/solutions/growth-systems",
  },
  openGraph: {
    title: "Performance Marketing Agency for D2C Brands | Go Digital",
    description: "Performance marketing agency for D2C and ecommerce brands in India, Dubai/UAE, the UK, US and Australia. Meta Ads, Google Ads, SEO and WhatsApp marketing, focused on ROAS and profit.",
    url: "https://www.godigitalagency.in/solutions/growth-systems",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Performance Marketing Agency for D2C Brands | Go Digital",
    description: "Performance marketing agency for D2C and ecommerce brands in India, Dubai/UAE, the UK, US and Australia. Meta Ads, Google Ads, SEO and WhatsApp marketing, focused on ROAS and profit.",
    images: ["/og-image.png"],
  },
};

// Services listed on the page (used for the OfferCatalog schema)
const growthServices = [
  "Paid Media (Meta Ads & Google Ads)",
  "SEO & Organic Growth",
  "Social Media Marketing",
  "Email & WhatsApp Marketing",
  "Influencer Marketing & UGC",
  "Analytics & Tracking",
  "Conversion Rate Optimization",
  "Landing Pages & Funnels",
];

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
  audience: {
    "@type": "BusinessAudience",
    name: "D2C and ecommerce brands",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Growth marketing services",
    itemListElement: growthServices.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service },
    })),
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.godigitalagency.in/" },
    { "@type": "ListItem", position: 2, name: "Solutions", item: "https://www.godigitalagency.in/solutions" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Performance Marketing",
      item: "https://www.godigitalagency.in/solutions/growth-systems",
    },
  ],
};

export default function GrowthSystemsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <GrowthSystemsClient />
    </>
  );
}
