import type { Metadata } from "next";
import { ServiceLandingPage, type LandingData } from "@/components/landing/ServiceLandingPage";

const PAGE_URL = "https://www.godigitalagency.in/digital-marketing-agency-in-delhi";
const TITLE = "Digital Marketing Agency in Delhi for D2C & Ecommerce Brands | Go Digital";
const DESCRIPTION = "Digital marketing agency in Delhi for D2C and ecommerce brands: Meta & Google Ads, Shopify, SEO and social media. 55+ brands incl. Raymond and Titan Eye+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
};

const data: LandingData = {
  "path": "/digital-marketing-agency-in-delhi",
  "breadcrumb": "Digital Marketing Agency in Delhi",
  "h1": "Digital Marketing Agency in Delhi for",
  "h1Highlight": "D2C & Ecommerce Brands",
  "intro": "Go Digital is a Delhi digital marketing agency based in Shahdara, East Delhi. We grow D2C, ecommerce and retail brands with Meta and Google Ads, Shopify stores, SEO and social media, on a fixed monthly fee.",
  "stats": [
    {
      "value": "55+",
      "label": "brands worked with, including Raymond and Titan Eye+"
    },
    {
      "value": "₹1 Cr+",
      "label": "revenue from Titan Eye+ stores in a single month"
    },
    {
      "value": "4X",
      "label": "monthly revenue growth for Gabru (₹2.5L to ₹10L+)"
    }
  ],
  "servicesHeading": "Digital marketing services in Delhi",
  "services": [
    {
      "title": "Performance Marketing (Meta & Google Ads)",
      "text": "Meta Ads (Facebook and Instagram) and Google Ads built around ROAS, cost per order and profit, with creative testing, Pixel and Conversions API tracking, and weekly reporting.",
      "href": "/performance-marketing-agency-delhi"
    },
    {
      "title": "Shopify Development",
      "text": "New Shopify stores, redesigns and migrations from WooCommerce, with speed, checkout and conversion fixes, so the traffic you pay for turns into orders.",
      "href": "/shopify-development-company-delhi"
    },
    {
      "title": "SEO & Local SEO",
      "text": "Technical SEO, content and Google Business Profile work that brings high-intent searches from Google, Maps and AI assistants, month after month.",
      "href": "/solutions/growth-systems"
    },
    {
      "title": "Social Media Marketing",
      "text": "Social media management, reels, ad creatives and influencer campaigns for fashion, beauty, food and lifestyle brands.",
      "href": "/social-media-marketing-agency-delhi"
    }
  ],
  "resultsHeading": "What we have done for brands like yours",
  "caseStudies": [
    {
      "brand": "Titan Eye+",
      "type": "Retail, hyperlocal ads",
      "result": "₹1 Cr+ revenue from the stores in one month",
      "href": "/work/titan-eye"
    },
    {
      "brand": "Raymond",
      "type": "Retail, store footfall campaigns",
      "result": "₹25 lakh+ from one store in 30 days",
      "href": "/work/raymond"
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
    }
  ],
  "stepsHeading": "From first call to weekly growth",
  "steps": [
    {
      "title": "Free strategy call",
      "text": "30 minutes on your brand, current numbers, budget and goals. We tell you honestly what we would fix first."
    },
    {
      "title": "Audit and 90-day plan",
      "text": "We review your ads, website, tracking and Instagram, and share a 90-day plan with clear targets."
    },
    {
      "title": "Launch in 2 weeks",
      "text": "Tracking fixed, first creatives live and campaigns running, with one point of contact on WhatsApp."
    },
    {
      "title": "Weekly reporting",
      "text": "Every week: spend, orders, cost per order and ROAS, plus what we are testing next."
    }
  ],
  "faqHeading": "Questions about hiring a digital marketing agency in Delhi",
  "faqs": [
    {
      "q": "Which is the best digital marketing agency in Delhi for D2C brands?",
      "a": "The best agency is the one that has grown brands like yours and can show the numbers. Go Digital is a Delhi agency based in Shahdara, East Delhi, that works only with D2C, ecommerce and retail brands. Results include Titan Eye+ (₹1 crore+ from the stores in one month), Raymond (₹25 lakh+ from one store in 30 days) and Gabru (₹2.5 lakh to ₹10 lakh+ a month)."
    },
    {
      "q": "What services does Go Digital offer in Delhi?",
      "a": "Performance marketing on Meta and Google Ads, Shopify store development, SEO and local SEO, and social media marketing. One team handles the store, the ads and the tracking."
    },
    {
      "q": "How much does a digital marketing agency charge in Delhi?",
      "a": "Go Digital works on a fixed monthly retainer or a fixed project fee, agreed after a free strategy call. Your ad budget is paid separately to Meta or Google. We do not work on commission-only or revenue-share terms."
    },
    {
      "q": "Where is Go Digital's office in Delhi?",
      "a": "437/8A, Gali No 11, near Shalimar Park, Shahdara, Delhi 110032. You can call or WhatsApp us on +91 80766 25588."
    },
    {
      "q": "Do you work with brands outside Delhi?",
      "a": "Yes. We work with brands across Delhi NCR (Noida, Gurgaon, Ghaziabad) and the rest of India, and with brands selling in Dubai/UAE, the UK, the US and Australia."
    },
    {
      "q": "How soon will I see results?",
      "a": "Paid ads usually start bringing orders or leads in the first 1-2 weeks and settle after 4-6 weeks of creative and audience testing. SEO takes longer, usually 3-6 months for clear growth."
    },
    {
      "q": "Do you build and manage Shopify stores?",
      "a": "Yes. We build new Shopify stores, redesign and migrate existing ones, fix page speed and checkout, and run the ads that send traffic to them. Label Dua and Gabru are two of our Shopify projects."
    },
    {
      "q": "Which kinds of brands are the best fit?",
      "a": "Established or funded D2C and ecommerce brands that already sell online or run ads, retail brands that want more store footfall, and new brands launched by larger companies."
    }
  ],
  "schemaName": "Digital Marketing Agency in Delhi",
  "serviceType": "Digital marketing: performance marketing, Shopify development, SEO and social media marketing",
  "areaServed": [
    {
      "@type": "City",
      "name": "Delhi"
    },
    {
      "@type": "Place",
      "name": "Delhi NCR"
    }
  ],
  "description": "Digital marketing agency in Delhi for D2C and ecommerce brands: Meta & Google Ads, Shopify, SEO and social media. 55+ brands incl. Raymond and Titan Eye+."
};

export default function Page() {
  return <ServiceLandingPage data={data} />;
}
