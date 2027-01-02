import type { Metadata } from "next";
import { ServiceLandingPage, type LandingData } from "@/components/landing/ServiceLandingPage";

const PAGE_URL = "https://www.godigitalagency.in/meta-ads-agency-delhi";
const TITLE = "Meta Ads Agency in Delhi | Facebook & Instagram Ads for D2C | Go Digital";
const DESCRIPTION = "Meta ads agency in Delhi for D2C and ecommerce brands: Facebook & Instagram ads, creatives and Pixel tracking. 5.19X ROAS for Pushpanjali. Fixed monthly fee.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
};

const data: LandingData = {
  path: "/meta-ads-agency-delhi",
  breadcrumb: "Meta Ads Agency in Delhi",
  h1: "Meta Ads Agency in Delhi for",
  h1Highlight: "Facebook & Instagram Ads",
  intro:
    "Go Digital plans, makes and runs Facebook and Instagram ads for D2C, ecommerce and retail brands from Shahdara, Delhi. We test new creatives every week, move budget to the ads that sell, and report orders, cost per order and ROAS from Meta Ads Manager, on a fixed monthly fee.",
  stats: [
    { value: "5.19X", label: "return on ad spend in a Meta sales campaign for Pushpanjali" },
    { value: "250+", label: "orders a day for Sweet N Savoury through digital channels" },
    { value: "11.35L", label: "accounts reached on Meta for The Family Cottage" },
  ],
  servicesHeading: "Meta ads services",
  services: [
    {
      title: "Sales campaigns for D2C stores",
      text: "Facebook and Instagram sales ads that send people straight to the product, with separate budgets for new buyers and repeat buyers.",
      href: "/performance-marketing-agency-delhi",
    },
    {
      title: "Ad creatives, reels and UGC",
      text: "Static ads, reels and creator-style videos made for Meta, with 3-5 new creatives tested every week so the account never runs on tired ads.",
      href: "/insights/meta-ads-creative-testing-framework-d2c-brands",
    },
    {
      title: "Lead ads and WhatsApp ads",
      text: "Lead forms and click-to-WhatsApp ads for services, stores and high-ticket products, as we ran for Ronnie's Garage.",
      href: "/work/ronnie-s-garage",
    },
    {
      title: "Pixel, Conversions API and GA4",
      text: "Meta Pixel and Conversions API set up on Shopify so Meta learns from real orders, checked against GA4 and your store data.",
      href: "/shopify-development-company-delhi",
    },
  ],
  resultsHeading: "Results from our Meta ad campaigns",
  caseStudies: [
    {
      brand: "Pushpanjali",
      type: "Food D2C, Meta sales ads",
      result: "Every ₹1 of ads came back as ₹5.19 in orders",
      href: "/work",
    },
    {
      brand: "Sweet N Savoury",
      type: "Bakery, Meta ads to the order page",
      result: "250+ orders a day through digital channels",
      href: "/work/sweet-n-savoury",
    },
    {
      brand: "Cara's Healthcare",
      type: "Skincare, Shopify + full-funnel ads",
      result: "A steady 3X return on ad spend within 90 days",
      href: "/work/cara-s-healthcare",
    },
    {
      brand: "Ronnie's Garage",
      type: "Car detailing, Meta lead ads to WhatsApp",
      result: "Grew from one outlet to two in a year",
      href: "/work/ronnie-s-garage",
    },
  ],
  stepsHeading: "How we run your Meta ads",
  steps: [
    {
      title: "Free ad account review",
      text: "On a 30-minute call we look at your Ads Manager, creatives, tracking and margins, and tell you honestly what is wasting money.",
    },
    {
      title: "Tracking and offer first",
      text: "We fix the Pixel and Conversions API, pick the products to push and agree a target cost per order or ROAS with you.",
    },
    {
      title: "Creative testing every week",
      text: "New hooks, reels and statics every week. Winners get more budget, losers are switched off within days.",
    },
    {
      title: "Weekly numbers on WhatsApp",
      text: "Spend, orders, cost per order and ROAS every week, plus what we are testing next. One point of contact.",
    },
  ],
  faqHeading: "Questions about hiring a Meta ads agency in Delhi",
  faqs: [
    {
      q: "Which is the best Meta ads agency in Delhi for D2C brands?",
      a: "Choose an agency that shows real numbers from Meta Ads Manager and makes its own creatives. Go Digital's Meta results include a 5.19X return on ad spend for Pushpanjali (from Meta Ads Manager), 250+ orders a day for Sweet N Savoury, and 11.35 lakh accounts reached with 35,791 link clicks for The Family Cottage, an ethnic wear store in Rajouri Garden.",
    },
    {
      q: "How much does a Facebook and Instagram ads agency charge in Delhi?",
      a: "Go Digital works on a fixed monthly retainer, agreed after a free strategy call, based on the number of campaigns and creatives you need. Your ad budget is paid directly to Meta. We do not work on commission-only or revenue-share terms.",
    },
    {
      q: "What is a good monthly Meta ads budget to start with?",
      a: "It depends on your product price and margins. We suggest a starting budget on the free call that is enough to test several creatives properly, then scale the ones that bring orders at your target cost.",
    },
    {
      q: "Do you make the ad creatives yourselves?",
      a: "Yes. Our team in Delhi plans and makes static ads, reels and creator-style videos for your campaigns, and refreshes them every week.",
    },
    {
      q: "Can you fix my Meta Pixel and Conversions API on Shopify?",
      a: "Yes. We set up and check the Meta Pixel, Conversions API and GA4 on Shopify so purchases are tracked correctly before we scale spend.",
    },
    {
      q: "Do you run Meta ads for brands outside Delhi?",
      a: "Yes. Our team is in Shahdara, Delhi and we run Meta ads for brands across India and abroad remotely, including a travel company in the UAE.",
    },
    {
      q: "Should I run Meta ads or Google ads first?",
      a: "Meta ads create demand with reels and images; Google ads catch people already searching. Most D2C brands start with Meta for new customers and add Google Search and Shopping once sales are steady. See our performance marketing page for how we run both.",
    },
    {
      q: "Where is your office?",
      a: "437/8A, Gali No 11, near Shalimar Park, Shahdara, Delhi 110032. Call or WhatsApp +91 80766 25588.",
    },
  ],
  schemaName: "Meta Ads Agency in Delhi",
  serviceType: "Meta Ads (Facebook and Instagram ads) management, ad creatives and Pixel tracking",
  areaServed: [
    { "@type": "City", name: "Delhi" },
    { "@type": "Place", name: "Delhi NCR" },
    { "@type": "Country", name: "India" },
  ],
  description: DESCRIPTION,
};

export default function Page() {
  return <ServiceLandingPage data={data} />;
}
