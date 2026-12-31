import type { Metadata } from "next";
import { ServiceLandingPage, type LandingData } from "@/components/landing/ServiceLandingPage";

const PAGE_URL = "https://www.godigitalagency.in/shopify-development-company-delhi";
const TITLE = "Shopify Development Company in Delhi | Shopify Experts for D2C Brands | Go Digital";
const DESCRIPTION = "Shopify development company in Delhi: new stores, redesigns, WooCommerce to Shopify migration and speed fixes for D2C brands. Book a free call.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
};

const data: LandingData = {
  "path": "/shopify-development-company-delhi",
  "breadcrumb": "Shopify Development Company in Delhi",
  "h1": "Shopify Development Company in Delhi for",
  "h1Highlight": "D2C Brands",
  "intro": "Go Digital builds, redesigns and migrates Shopify stores for D2C and ecommerce brands from our office in Shahdara, Delhi. The same team then runs the Meta and Google Ads that send traffic to your store, so design, speed and sales are handled together.",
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
  "servicesHeading": "Shopify services in Delhi",
  "services": [
    {
      "title": "New Shopify store",
      "text": "A store built around your products and your buyers: theme setup or custom design, collections, product pages, payments, COD and shipping apps, and tracking from day one.",
      "href": "/solutions/commerce-systems"
    },
    {
      "title": "Redesign and migration",
      "text": "Move from WooCommerce, Magento or a custom site to Shopify, or redesign an existing Shopify store, without losing products, customers or Google rankings.",
      "href": "/insights/shopify-vs-woocommerce-uae-d2c-brands"
    },
    {
      "title": "Speed and conversion fixes",
      "text": "Faster pages, a cleaner checkout and better product pages, so more of your visitors buy.",
      "href": "/insights/shopify-store-speed-optimization"
    },
    {
      "title": "Ads and growth after launch",
      "text": "Meta and Google Ads, Amazon and SEO for your new store, with weekly numbers on orders and cost per order.",
      "href": "/performance-marketing-agency-delhi"
    }
  ],
  "resultsHeading": "Shopify brands we have grown",
  "caseStudies": [
    {
      "brand": "Gabru",
      "type": "Men's grooming, Shopify + Amazon",
      "result": "Monthly revenue from ₹2.5 lakh to ₹10 lakh+",
      "href": "/work/Gabru"
    },
    {
      "brand": "Label Dua",
      "type": "Fashion, custom Shopify store",
      "result": "A custom Shopify store built for the label",
      "href": "/work/label-dua"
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
  "stepsHeading": "How a Shopify project runs",
  "steps": [
    {
      "title": "Free strategy call",
      "text": "We look at your products, current site and goals, and tell you what kind of store you need."
    },
    {
      "title": "Scope and timeline",
      "text": "A clear list of pages, features and apps, with a fixed project fee and a launch date."
    },
    {
      "title": "Design and build",
      "text": "We design, build and test the store on mobile and desktop, with your products and payments set up."
    },
    {
      "title": "Launch and grow",
      "text": "We launch, check tracking, and can run the ads and SEO that bring the first customers in."
    }
  ],
  "faqHeading": "Questions about Shopify development in Delhi",
  "faqs": [
    {
      "q": "Which is the best Shopify development company in Delhi?",
      "a": "Look for a team that has built Shopify stores for brands like yours and can show what happened after launch. Go Digital is a Shopify development company in Shahdara, Delhi. Our Shopify work includes Gabru (monthly revenue from ₹2.5 lakh to ₹10 lakh+ after a Shopify redesign and Amazon growth), Label Dua (custom Shopify store) and Sethi Watch Company (website plus ads with a consistent 5X return on ad spend)."
    },
    {
      "q": "How much does a Shopify store cost in India?",
      "a": "It depends on whether you use a ready theme or a custom design, how many products and apps you need, and the Shopify plan you pick. We quote a fixed project fee after a free call. Our guide on Shopify store costs in India explains the parts in detail."
    },
    {
      "q": "How long does it take to build a Shopify store?",
      "a": "A theme-based store is usually faster than a fully custom design. We share a fixed launch date in the scope, after we know your products and features."
    },
    {
      "q": "Can you move my WooCommerce store to Shopify?",
      "a": "Yes. We migrate products, customers and orders, and set up redirects so your Google rankings are protected."
    },
    {
      "q": "Do you set up Indian payments, COD and shipping?",
      "a": "Yes. We set up Indian payment gateways, cash on delivery and shipping apps as part of the build."
    },
    {
      "q": "Will you run ads for the store after launch?",
      "a": "Yes. Most of our Shopify clients also use us for Meta and Google Ads, SEO or social media, so one team is responsible for both the store and the sales."
    },
    {
      "q": "How do you charge?",
      "a": "A fixed project fee for the store, and a fixed monthly retainer if you also want ads or SEO. We do not work on commission-only or revenue-share terms."
    },
    {
      "q": "Where is your office?",
      "a": "437/8A, Gali No 11, near Shalimar Park, Shahdara, Delhi 110032. You can call or WhatsApp us on +91 80766 25588."
    }
  ],
  "schemaName": "Shopify Development Company in Delhi",
  "serviceType": "Shopify store development, redesign, migration and conversion optimisation",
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
  "description": "Shopify development company in Delhi: new stores, redesigns, WooCommerce to Shopify migration and speed fixes for D2C brands. Book a free call."
};

export default function Page() {
  return <ServiceLandingPage data={data} />;
}
