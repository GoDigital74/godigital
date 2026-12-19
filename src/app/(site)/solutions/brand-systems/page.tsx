import type { Metadata } from "next";
import BrandSystemsClient from "./BrandSystemsClient";

const pageUrl = "https://www.godigitalagency.in/solutions/brand-systems";
const pageDescription =
  "Social media marketing agency for D2C and retail brands: Instagram management, branding, ad creatives, reels and influencer campaigns that build trust and sales. Based in Delhi, serving India, US, UK, UAE and Australia.";

export const metadata: Metadata = {
  title: { absolute: "Social Media Marketing Agency for D2C Brands in Delhi | Go Digital" },
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Social Media Marketing & Branding Agency for D2C Brands | Go Digital",
    description: pageDescription,
    url: pageUrl,
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Social Media Marketing & Branding Agency for D2C Brands | Go Digital",
    description: pageDescription,
    images: ["/og-image.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Social Media Marketing & Branding for D2C Brands",
  serviceType: "Social media marketing, branding, ad creatives and influencer marketing",
  url: pageUrl,
  description: pageDescription,
  provider: {
    "@type": "Organization",
    name: "Go Digital",
    url: "https://www.godigitalagency.in",
  },
  areaServed: ["India", "United States", "United Kingdom", "United Arab Emirates", "Australia"],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.godigitalagency.in" },
    { "@type": "ListItem", position: 2, name: "Social Media Marketing & Branding", item: pageUrl },
  ],
};

export default function BrandSystemsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceSchema, breadcrumbSchema]) }}
      />
      <BrandSystemsClient />
    </>
  );
}
