import type { Metadata } from "next";
import BrandSystemsClient from "./BrandSystemsClient";

export const metadata: Metadata = {
  title: { absolute: "Social Media Marketing & Branding Agency in Delhi | GoDigital" },
  description: "Social media management, branding, ad creatives and influencer campaigns for D2C and retail brands. Social media marketing agency in Delhi that builds trust and recall.",
  alternates: {
    canonical: "https://www.godigitalagency.in/solutions/brand-systems",
  },
  openGraph: {
    title: "Brand Systems & Creative | GoDigital",
    description: "Social media management, branding, ad creatives and influencer campaigns for D2C and retail brands. Social media marketing agency in Delhi that builds trust and recall.",
    url: "https://www.godigitalagency.in/solutions/brand-systems",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand Systems & Creative | GoDigital",
    description: "Social media management, branding, ad creatives and influencer campaigns for D2C and retail brands. Social media marketing agency in Delhi that builds trust and recall.",
    images: ["/og-image.png"],
  },
};

export default function BrandSystemsPage() {
  return <BrandSystemsClient />;
}