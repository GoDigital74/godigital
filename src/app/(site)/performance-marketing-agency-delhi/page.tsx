import type { Metadata } from "next";
import { ServiceLandingPage, type LandingData } from "@/components/landing/ServiceLandingPage";

const PAGE_URL = "https://www.godigitalagency.in/performance-marketing-agency-delhi";
const TITLE = "Performance Marketing Agency in Delhi | Meta & Google Ads for D2C | Go Digital";
const DESCRIPTION = "Performance marketing agency in Delhi: Meta & Google Ads for D2C and retail brands, focused on ROAS. Titan Eye+ stores made Rs 1 Cr+ in a month.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
};

const data: LandingData = {
  "path": "/performance-marketing-agency-delhi",
  "breadcrumb": "Performance Marketing Agency in Delhi",
  "h1": "Performance Marketing Agency in Delhi for",
  "h1Highlight": "Meta & Google Ads",
  "intro": "Go Digital runs Meta and Google Ads for D2C, ecommerce and retail brands from Shahdara, Delhi. We plan campaigns around orders, cost per order and return on ad spend, and report the numbers every week, on a fixed monthly fee.",
  "stats": [
    {
      "value": "₹1 Cr+",
      "label": "revenue from Titan Eye+ stores in a single month"
    },
    {
      "value": "₹25L+",
      "label": "from one Raymond store in 30 days"
    },
    {
      "value": "5X",
      "label": "consistent return on ad spend for Sethi Watch Company"
    }
  ],
  "servicesHeading": "Performance marketing services",
  "services": [
    {
      "title": "Meta Ads (Facebook & Instagram)",
      "text": "Full-funnel campaigns for new customers and repeat buyers, with regular creative tests and clear audience structure.",
      "href": "/insights/meta-ads-creative-testing-framework-d2c-brands"
    },
    {
      "title": "Google Ads",
      "text": "Search, Shopping and Performance Max campaigns for people already looking for what you sell.",
      "href": "/solutions/growth-systems"
    },
    {
      "title": "Ad creatives and UGC",
      "text": "Static ads, reels and creator-style videos made for ads, tested every week to find what sells.",
      "href": "/social-media-marketing-agency-delhi"
    },
    {
      "title": "Tracking and reporting",
      "text": "Meta Pixel, Conversions API and GA4 set up properly, so every rupee of spend is measured.",
      "href": "/solutions/growth-systems"
    }
  ],
  "resultsHeading": "Results from our ad campaigns",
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
      "brand": "Sethi Watch Company",
      "type": "Watches, website + Meta & Google Ads",
      "result": "A consistent 5X return on ad spend",
      "href": "/work/sethi-watch-company"
    },
    {
      "brand": "Tokii",
      "type": "US ecommerce, Google, TikTok & Amazon",
      "result": "$3,500+ a month in US sales, plus $1,200+ on Amazon",
      "href": "/work/tokii"
    }
  ],
  "stepsHeading": "How we run your ads",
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
  "faqHeading": "Questions about hiring a performance marketing agency in Delhi",
  "faqs": [
    {
      "q": "Which is the best performance marketing agency in Delhi?",
      "a": "Ask any agency for results with real numbers. Go Digital's ad results include Titan Eye+ (₹1 crore+ revenue from the stores in one month), Raymond (₹25 lakh+ from one store in 30 days) and Sethi Watch Company (a consistent 5X return on ad spend)."
    },
    {
      "q": "How much does a performance marketing agency charge?",
      "a": "Go Digital works on a fixed monthly retainer or a fixed project fee, agreed after a free strategy call. Your ad budget is paid separately to Meta or Google. We do not work on commission-only or revenue-share terms."
    },
    {
      "q": "What ad budget do I need?",
      "a": "It depends on your product, price and goals. On the free call we look at your numbers and suggest a starting ad budget that can give clear results."
    },
    {
      "q": "What ROAS can I expect?",
      "a": "Return on ad spend depends on your margins, price and creatives. We agree a target ROAS or cost per order with you before we start, and report against it every week."
    },
    {
      "q": "How soon will ads bring results?",
      "a": "Ads usually start bringing orders or leads in the first 1-2 weeks and settle after 4-6 weeks of creative and audience testing."
    },
    {
      "q": "Do you make the ad creatives?",
      "a": "Yes. We plan and make static ads, reels and creator-style videos for your campaigns, and test new ones every week."
    },
    {
      "q": "Do you run ads for retail stores?",
      "a": "Yes. We run hyperlocal Meta and Google campaigns that bring people into stores, as we did for Titan Eye+ and Raymond."
    },
    {
      "q": "Where is your office?",
      "a": "437/8A, Gali No 11, near Shalimar Park, Shahdara, Delhi 110032. You can call or WhatsApp us on +91 80766 25588."
    }
  ],
  "schemaName": "Performance Marketing Agency in Delhi",
  "serviceType": "Performance marketing: Meta Ads, Google Ads, creative testing and tracking",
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
  "description": "Performance marketing agency in Delhi: Meta & Google Ads for D2C and retail brands, focused on ROAS. Titan Eye+ stores made Rs 1 Cr+ in a month."
};

export default function Page() {
  return <ServiceLandingPage data={data} />;
}
