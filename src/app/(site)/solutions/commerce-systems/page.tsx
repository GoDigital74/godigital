import type { Metadata } from "next";
import CommerceSystemsClient from "./CommerceSystemsClient";

export const metadata: Metadata = {
  title: { absolute: "Shopify Development & Ecommerce Agency in Delhi | GoDigital" },
  description: "Shopify store development, migration and speed optimisation plus Amazon marketplace growth for D2C brands. Ecommerce agency in Delhi focused on conversions.",
  alternates: {
    canonical: "https://www.godigitalagency.in/solutions/commerce-systems",
  },
  openGraph: {
    title: "Commerce Systems | GoDigital",
    description: "Shopify store development, migration and speed optimisation plus Amazon marketplace growth for D2C brands. Ecommerce agency in Delhi focused on conversions.",
    url: "https://www.godigitalagency.in/solutions/commerce-systems",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Commerce Systems | GoDigital",
    description: "Shopify store development, migration and speed optimisation plus Amazon marketplace growth for D2C brands. Ecommerce agency in Delhi focused on conversions.",
    images: ["/og-image.png"],
  },
};

export default function CommerceSystemsPage() {
  return <CommerceSystemsClient />;
}