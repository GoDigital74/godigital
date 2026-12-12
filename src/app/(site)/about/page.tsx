import type { Metadata } from "next";
import AboutClient from "./AboutClient";

// 1. Export your unique SEO metadata (Server-side)
export const metadata: Metadata = {
  title: { absolute: "About GoDigital | Digital Marketing Agency in Delhi" },
  description: "GoDigital is a Delhi-based digital marketing agency founded by Aman Agarwal. 350+ brands across fashion, beauty, F&B and retail grown with ads, Shopify and SEO.",
  alternates: {
    canonical: "https://www.godigitalagency.in/about",
  },
  openGraph: {
    title: "About Us | GoDigital",
    description: "We combine strategy, creativity and performance to build systems that attract, convert and scale.",
    url: "https://www.godigitalagency.in/about",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | GoDigital",
    description: "We combine strategy, creativity and performance to build systems that attract, convert and scale.",
    images: ["/og-image.png"],
  },
};

// 2. Render your animated client component
export default function AboutPage() {
  return <AboutClient />;
}

