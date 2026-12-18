import type { Metadata } from "next";
import AboutClient from "./AboutClient";

// 1. Export your unique SEO metadata (Server-side)
export const metadata: Metadata = {
  title: { absolute: "About Go Digital | D2C, Shopify & Meta Ads Agency in Delhi" },
  description:
    "Go Digital is a Delhi-based digital marketing agency founded by Aman Agarwal in 2024. 350+ D2C and ecommerce brands grown with Meta & Google Ads, Shopify and SEO.",
  alternates: {
    canonical: "https://www.godigitalagency.in/about",
  },
  openGraph: {
    title: "About Go Digital | D2C & Shopify Marketing Agency",
    description:
      "Meet Go Digital: strategy, creative and performance marketing that help D2C brands attract, convert and scale. 350+ brands grown.",
    url: "https://www.godigitalagency.in/about",
    siteName: "Go Digital",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Go Digital | D2C & Shopify Marketing Agency",
    description:
      "Meet Go Digital: strategy, creative and performance marketing that help D2C brands attract, convert and scale. 350+ brands grown.",
    images: ["/og-image.png"],
  },
};

const aboutLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://www.godigitalagency.in/about#webpage",
      url: "https://www.godigitalagency.in/about",
      name: "About Go Digital",
      description:
        "Go Digital is a Delhi-based digital marketing agency for D2C and ecommerce brands: Meta & Google Ads, Shopify development and SEO.",
      isPartOf: { "@id": "https://www.godigitalagency.in/#website" },
      about: { "@id": "https://www.godigitalagency.in/#business" },
      mainEntity: { "@id": "https://www.godigitalagency.in/#business" },
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": "https://www.godigitalagency.in/about#aman-agarwal",
      name: "Aman Agarwal",
      jobTitle: "Founder",
      worksFor: { "@id": "https://www.godigitalagency.in/#business" },
      sameAs: ["https://www.linkedin.com/in/aman-agarwal17/"],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.godigitalagency.in/" },
        { "@type": "ListItem", position: 2, name: "About", item: "https://www.godigitalagency.in/about" },
      ],
    },
  ],
};

// 2. Render your animated client component
export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutLd) }}
      />
      <AboutClient />
    </>
  );
}
