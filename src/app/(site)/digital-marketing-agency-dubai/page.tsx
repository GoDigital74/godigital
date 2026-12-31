import type { Metadata } from "next";
import { ServiceLandingPage, type LandingData } from "@/components/landing/ServiceLandingPage";

const PAGE_URL = "https://www.godigitalagency.in/digital-marketing-agency-dubai";
const TITLE = "Digital Marketing Agency for Dubai & UAE Brands | Meta Ads & Shopify | Go Digital";
const DESCRIPTION = "Digital marketing for Dubai and UAE D2C brands: Meta & Google Ads, Shopify stores and social media, on a fixed monthly fee. Book a free call.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
};

const data: LandingData = {
  "path": "/digital-marketing-agency-dubai",
  "breadcrumb": "Digital Marketing Agency for Dubai & UAE",
  "h1": "Digital Marketing Agency for",
  "h1Highlight": "Dubai & UAE Brands",
  "intro": "Go Digital is a digital marketing and Shopify agency based in Delhi that works remotely with brands in Dubai and across the UAE. We run Meta and Google Ads, build Shopify stores and manage social media, with calls in UAE working hours (India is 1.5 hours ahead of the UAE).",
  "stats": [
    {
      "value": "55+",
      "label": "brands worked with, including Raymond and Titan Eye+"
    },
    {
      "value": "4X",
      "label": "monthly revenue growth for Gabru (₹2.5L to ₹10L+)"
    },
    {
      "value": "5X",
      "label": "consistent return on ad spend for Sethi Watch Company"
    }
  ],
  "servicesHeading": "Services for Dubai and UAE brands",
  "services": [
    {
      "title": "Meta and Google Ads",
      "text": "Campaigns for UAE buyers, built around orders and cost per order. We have run ads for a travel company in the UAE.",
      "href": "/performance-marketing-agency-delhi"
    },
    {
      "title": "Shopify stores for the UAE",
      "text": "Shopify stores set up for UAE payments, shipping and AED pricing, or a move from WooCommerce to Shopify.",
      "href": "/insights/shopify-vs-woocommerce-uae-d2c-brands"
    },
    {
      "title": "Social media and content",
      "text": "Instagram content, reels and ad creatives for Dubai lifestyle, fashion and beauty brands.",
      "href": "/social-media-marketing-agency-delhi"
    },
    {
      "title": "Tracking and reporting",
      "text": "Meta Pixel, Conversions API and GA4 set up properly, with weekly reports on spend, orders and ROAS.",
      "href": "/solutions/growth-systems"
    }
  ],
  "resultsHeading": "Results we have delivered",
  "caseStudies": [
    {
      "brand": "Tokii",
      "type": "US ecommerce, Google, TikTok & Amazon",
      "result": "$3,500+ a month in US sales, plus $1,200+ on Amazon",
      "href": "/work/tokii"
    },
    {
      "brand": "Gabru",
      "type": "Men's grooming, Shopify + Amazon",
      "result": "Monthly revenue from ₹2.5 lakh to ₹10 lakh+",
      "href": "/work/Gabru"
    },
    {
      "brand": "Sethi Watch Company",
      "type": "Watches, website + Meta & Google Ads",
      "result": "A consistent 5X return on ad spend",
      "href": "/work/sethi-watch-company"
    },
    {
      "brand": "Titan Eye+",
      "type": "Retail, hyperlocal ads",
      "result": "₹1 Cr+ revenue from the stores in one month",
      "href": "/work/titan-eye"
    }
  ],
  "stepsHeading": "How we work with UAE brands",
  "steps": [
    {
      "title": "Free strategy call",
      "text": "A 30-minute video call in UAE hours on your brand, numbers and goals."
    },
    {
      "title": "Audit and 90-day plan",
      "text": "We review your ads, store and Instagram and share a 90-day plan with clear targets."
    },
    {
      "title": "Launch in 2 weeks",
      "text": "Tracking fixed, creatives live and campaigns running, with one point of contact on WhatsApp."
    },
    {
      "title": "Weekly reporting",
      "text": "Every week: spend, orders, cost per order and ROAS, and what we test next."
    }
  ],
  "faqHeading": "Questions from Dubai and UAE brands",
  "faqs": [
    {
      "q": "Do you have an office in Dubai?",
      "a": "No. Our team is in Delhi, India, and works remotely with UAE brands over video calls and WhatsApp, in UAE working hours."
    },
    {
      "q": "Why hire an Indian agency for a Dubai brand?",
      "a": "You get an experienced team for Meta Ads, Google Ads, Shopify and content, with one point of contact, on a fixed monthly fee. India is only 1.5 hours ahead of the UAE, so working hours overlap."
    },
    {
      "q": "Have you worked with UAE or international brands?",
      "a": "Yes. We have run ads for a travel company in the UAE, and grew Tokii, a US ecommerce brand, to $3,500+ a month in US sales plus $1,200+ on Amazon."
    },
    {
      "q": "Can you build a Shopify store for the UAE?",
      "a": "Yes. We set up Shopify stores with UAE payment, shipping and AED pricing, or move your store from WooCommerce to Shopify."
    },
    {
      "q": "How much do you charge?",
      "a": "Go Digital works on a fixed monthly retainer or a fixed project fee, agreed after a free call. Your ad budget is paid separately. We do not work on commission-only or revenue-share terms."
    },
    {
      "q": "How do we communicate?",
      "a": "A weekly video call, a shared report and a WhatsApp group with your account lead."
    }
  ],
  "schemaName": "Digital Marketing Agency for Dubai and UAE Brands",
  "serviceType": "Digital marketing for UAE brands: Meta & Google Ads, Shopify development and social media",
  "areaServed": [
    {
      "@type": "City",
      "name": "Dubai"
    },
    {
      "@type": "Country",
      "name": "United Arab Emirates"
    }
  ],
  "description": "Digital marketing for Dubai and UAE D2C brands: Meta & Google Ads, Shopify stores and social media, on a fixed monthly fee. Book a free call."
};

export default function Page() {
  return <ServiceLandingPage data={data} />;
}
