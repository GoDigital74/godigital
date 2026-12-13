import { client } from "@/sanity/lib/client";
import WorkClient from "./WorkClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "D2C & Shopify Case Studies: Brands We Have Grown",
  description: "Real results from 350+ D2C, ecommerce and retail brands, Raymond and Titan Eye among them: Meta & Google Ads, Shopify development and SEO by GoDigital, Delhi.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "D2C & Shopify Case Studies: Brands We Have Grown | GoDigital",
    description: "Real results from 350+ D2C, ecommerce and retail brands, Raymond and Titan Eye among them: Meta & Google Ads, Shopify development and SEO by GoDigital, Delhi.",
    url: "https://www.godigitalagency.in/work",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "D2C & Shopify Case Studies: Brands We Have Grown | GoDigital",
    description: "Real results from 350+ D2C, ecommerce and retail brands, Raymond and Titan Eye among them: Meta & Google Ads, Shopify development and SEO by GoDigital, Delhi.",
    images: ["/og-image.png"],
  },
};
// Fetch data from Sanity on the server
async function getCaseStudies() {
  const query = `
    *[_type == "project"] | order(date desc) {
      "id": slug.current,
      "title": brand,
      desc,
      category,
      date,
      "metrics": cardMetrics[]{value, label},
      "image": coverImage.asset->url
    }
  `;
  return client.fetch(query);
}

// Revalidate the page every 60 seconds to catch new publishes
export const revalidate = 60;

export default async function WorkPage() {
  const caseStudies = await getCaseStudies();

  // Pass the fetched Sanity data into your animated Client component
  return <WorkClient initialCaseStudies={caseStudies} />;
}
