import type { Metadata } from "next";
import { ServiceLandingPage, type LandingData } from "@/components/landing/ServiceLandingPage";

const PAGE_URL = "https://www.godigitalagency.in/digital-marketing-agency-east-delhi";
const TITLE = "Digital Marketing Agency in East Delhi (Shahdara) | Go Digital";
const DESCRIPTION = "Digital marketing agency in Shahdara, East Delhi: Meta & Google Ads, local SEO, Google Business Profile, Shopify and social media for brands and stores.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
};

const data: LandingData = {
  "path": "/digital-marketing-agency-east-delhi",
  "breadcrumb": "Digital Marketing Agency in East Delhi",
  "h1": "Digital Marketing Agency in East Delhi,",
  "h1Highlight": "Shahdara",
  "intro": "Go Digital's office is in Shahdara, near Shalimar Park, East Delhi. We help D2C brands, retail stores and local businesses across East Delhi and Ghaziabad get more customers with Meta and Google Ads, local SEO, Shopify and social media.",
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
      "value": "₹25L+",
      "label": "from one Raymond store in 30 days"
    }
  ],
  "servicesHeading": "Digital marketing services in East Delhi",
  "services": [
    {
      "title": "Hyperlocal ads for stores",
      "text": "Meta and Google Ads that reach people near your store and bring them in, as we did for Titan Eye+ and Raymond.",
      "href": "/performance-marketing-agency-delhi"
    },
    {
      "title": "Local SEO and Google Business Profile",
      "text": "Better Google Maps rankings, a complete Business Profile, more reviews and more calls from local searches.",
      "href": "/solutions/growth-systems"
    },
    {
      "title": "Shopify and websites",
      "text": "Online stores and websites for East Delhi brands that want to sell across India.",
      "href": "/shopify-development-company-delhi"
    },
    {
      "title": "Social media",
      "text": "Instagram content, reels and ads for local shops, restaurants and D2C brands.",
      "href": "/social-media-marketing-agency-delhi"
    }
  ],
  "resultsHeading": "Results for stores and brands",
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
      "brand": "Ronnie's Garage",
      "type": "Meta lead generation",
      "result": "Grew from one outlet to two",
      "href": "/work/ronnie-s-garage"
    },
    {
      "brand": "Gabru",
      "type": "Men's grooming, Shopify + Amazon",
      "result": "Monthly revenue from ₹2.5 lakh to ₹10 lakh+",
      "href": "/work/Gabru"
    }
  ],
  "stepsHeading": "How we work with East Delhi businesses",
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
  "faqHeading": "Questions about digital marketing in East Delhi",
  "faqs": [
    {
      "q": "Which is the best digital marketing agency in East Delhi?",
      "a": "Pick an agency close enough to meet and with real results. Go Digital is based in Shahdara, East Delhi, and has worked with 55+ brands, including Raymond and Titan Eye+, whose stores made ₹1 crore+ in one month from our hyperlocal campaigns."
    },
    {
      "q": "Where exactly is your office?",
      "a": "437/8A, Gali No 11, near Shalimar Park, Shahdara, Delhi 110032. You can call or WhatsApp us on +91 80766 25588."
    },
    {
      "q": "Which areas do you serve?",
      "a": "All of East Delhi, including Shahdara, Dilshad Garden, Vivek Vihar, Preet Vihar, Laxmi Nagar, Krishna Nagar and Mayur Vihar, plus Ghaziabad, Noida and the rest of Delhi NCR."
    },
    {
      "q": "Can I meet you at the office?",
      "a": "Yes. Book a free call first, and we can meet at our Shahdara office if that suits you."
    },
    {
      "q": "Do you help local shops get more customers?",
      "a": "Yes. We run hyperlocal Meta and Google Ads and improve your Google Business Profile, so people nearby find you and visit."
    },
    {
      "q": "How much do you charge?",
      "a": "Go Digital works on a fixed monthly retainer or a fixed project fee, agreed after a free strategy call. Your ad budget is paid separately to Meta or Google. We do not work on commission-only or revenue-share terms."
    },
    {
      "q": "Do you build websites and Shopify stores?",
      "a": "Yes. We build Shopify stores and websites, and run the ads that bring visitors to them."
    }
  ],
  "schemaName": "Digital Marketing Agency in East Delhi",
  "serviceType": "Digital marketing for East Delhi businesses: hyperlocal ads, local SEO, Shopify and social media",
  "areaServed": [
    {
      "@type": "Place",
      "name": "East Delhi"
    },
    {
      "@type": "Place",
      "name": "Shahdara"
    },
    {
      "@type": "City",
      "name": "Ghaziabad"
    }
  ],
  "description": "Digital marketing agency in Shahdara, East Delhi: Meta & Google Ads, local SEO, Google Business Profile, Shopify and social media for brands and stores."
};

export default function Page() {
  return <ServiceLandingPage data={data} />;
}
