import { client } from "@/sanity/lib/client";
import InsightsClient from "./InsightsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "D2C Marketing, Meta Ads & Shopify Growth Blog | Go Digital Insights" },
  description: "Practical guides on D2C marketing, Meta & Google Ads, Shopify growth and SEO from Go Digital, a Delhi performance marketing agency that has grown 350+ brands.",
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title: "D2C Marketing, Meta Ads & Shopify Growth Blog | Go Digital Insights",
    description: "Practical guides on D2C marketing, Meta & Google Ads, Shopify growth and SEO from Go Digital, a Delhi performance marketing agency that has grown 350+ brands.",
    url: "https://www.godigitalagency.in/insights",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "D2C Marketing, Meta Ads & Shopify Growth Blog | Go Digital Insights",
    description: "Practical guides on D2C marketing, Meta & Google Ads, Shopify growth and SEO from Go Digital, a Delhi performance marketing agency that has grown 350+ brands.",
    images: ["/og-image.png"],
  },
};

async function getPosts() {
  const query = `
    *[_type == "post"] | order(publishedAt desc) {
      "id": _id,
      title,
      "slug": slug.current,
      author,
      readTime,
      categories,
      publishedAt,
      "image": mainImage.asset->url,
      "imageAlt": mainImage.alt
    }
  `;
  return client.fetch(query);
}


export const revalidate = 60; // Revalidate every 60 seconds


export default async function InsightsPage() {
  const posts = await getPosts();
  return <InsightsClient initialPosts={posts} />;
}
