import type { Metadata } from "next";
import CommerceSystemsClient from "./CommerceSystemsClient";

export const metadata: Metadata = {
  title: { absolute: "Shopify Development & Ecommerce Agency in Delhi | Go Digital" },
  description: "Shopify store development, migration and speed optimisation plus Amazon marketplace growth for D2C brands. Ecommerce agency in Delhi focused on conversions.",
  alternates: {
    canonical: "https://www.godigitalagency.in/solutions/commerce-systems",
  },
  openGraph: {
    title: "Shopify Development Agency for D2C Brands | Go Digital",
    description: "Shopify store development, migration and speed optimisation plus Amazon marketplace growth for D2C brands. Ecommerce agency in Delhi focused on conversions.",
    url: "https://www.godigitalagency.in/solutions/commerce-systems",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Development Agency for D2C Brands | Go Digital",
    description: "Shopify store development, migration and speed optimisation plus Amazon marketplace growth for D2C brands. Ecommerce agency in Delhi focused on conversions.",
    images: ["/og-image.png"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Shopify Development & Ecommerce for D2C Brands",
  serviceType: "Shopify store development, migration, speed optimization and marketplace growth",
  url: "https://www.godigitalagency.in/solutions/commerce-systems",
  description:
    "Shopify store building, migration and speed optimization, plus Amazon marketplace growth, for D2C and ecommerce brands, focused on conversions.",
  provider: {
    "@type": "Organization",
    name: "Go Digital",
    url: "https://www.godigitalagency.in",
  },
  areaServed: ["India", "United States", "United Kingdom", "United Arab Emirates", "Australia"],
};

export default function CommerceSystemsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <CommerceSystemsClient />
    </>
  );
}
