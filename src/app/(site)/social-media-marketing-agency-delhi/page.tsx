import type { Metadata } from "next";
import { ServiceLandingPage, type LandingData } from "@/components/landing/ServiceLandingPage";

const PAGE_URL = "https://www.godigitalagency.in/social-media-marketing-agency-delhi";
const TITLE = "Social Media Marketing Agency in Delhi | Reels, Content & Ads | Go Digital";
const DESCRIPTION = "Social media marketing agency in Delhi for fashion, beauty and food brands: Instagram management, reels, ad creatives and influencer campaigns.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
};

const data: LandingData = {
  "path": "/social-media-marketing-agency-delhi",
  "breadcrumb": "Social Media Marketing Agency in Delhi",
  "h1": "Social Media Marketing Agency in Delhi for",
  "h1Highlight": "Fashion, Beauty & Food Brands",
  "intro": "Go Digital manages Instagram and social media for D2C, fashion, beauty, food and lifestyle brands from Shahdara, Delhi. We plan content that builds the brand, then turn the best of it into ads that sell.",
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
      "value": "₹1 Cr+",
      "label": "revenue from Titan Eye+ stores in a single month"
    }
  ],
  "servicesHeading": "Social media services in Delhi",
  "services": [
    {
      "title": "Social media management",
      "text": "A monthly content plan, posting, captions, hashtags and community replies on Instagram, Facebook and LinkedIn.",
      "href": "/solutions/brand-systems"
    },
    {
      "title": "Reels and content production",
      "text": "Reels, product shoots and creator-style videos planned around what your buyers watch and save.",
      "href": "/solutions/brand-systems"
    },
    {
      "title": "Ad creatives",
      "text": "The best organic content turned into Meta ads, tested every week for cost per order.",
      "href": "/performance-marketing-agency-delhi"
    },
    {
      "title": "Influencer and UGC campaigns",
      "text": "Creators and UGC videos matched to your brand and budget, with the content reused in ads.",
      "href": "/solutions/brand-systems"
    }
  ],
  "resultsHeading": "Brands we create for",
  "caseStudies": [
    {
      "brand": "Sita Ram Diwan Chand",
      "type": "Hospitality, social media & content",
      "result": "Social media and content for the Delhi restaurant brand",
      "href": "/work/sita-ram-diwan-chand"
    },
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
      "brand": "Raymond",
      "type": "Retail, store footfall campaigns",
      "result": "₹25 lakh+ from one store in 30 days",
      "href": "/work/raymond"
    }
  ],
  "stepsHeading": "How we run your social media",
  "steps": [
    {
      "title": "Free strategy call",
      "text": "We look at your Instagram, competitors and goals, and tell you what we would change first."
    },
    {
      "title": "Content plan",
      "text": "A monthly plan of posts, reels and stories, with hooks and captions, shared before anything goes live."
    },
    {
      "title": "Create and post",
      "text": "We shoot, edit, post and reply to comments, with one point of contact on WhatsApp."
    },
    {
      "title": "Monthly report",
      "text": "Reach, saves, profile visits and sales from social, plus the plan for next month."
    }
  ],
  "faqHeading": "Questions about hiring a social media agency in Delhi",
  "faqs": [
    {
      "q": "Which is the best social media marketing agency in Delhi?",
      "a": "Choose an agency that has worked with brands in your category and links its content to sales. Go Digital is a social media and performance agency in Shahdara, Delhi, working with fashion, grooming, food and retail brands such as Gabru, Label Dua, Sita Ram Diwan Chand and Raymond."
    },
    {
      "q": "How much does a social media agency charge in Delhi?",
      "a": "Go Digital works on a fixed monthly retainer, based on the number of posts, reels and platforms. We share the exact fee after a free call. We do not work on commission-only or revenue-share terms."
    },
    {
      "q": "Do you shoot reels and product content?",
      "a": "Yes. We plan and produce reels, product shoots and creator-style videos for your brand."
    },
    {
      "q": "Do you also run Instagram ads?",
      "a": "Yes. We turn the best organic content into Meta ads and manage the campaigns, so social media and sales are handled by one team."
    },
    {
      "q": "Which platforms do you manage?",
      "a": "Mostly Instagram and Facebook for D2C brands, and LinkedIn for B2B brands."
    },
    {
      "q": "Do you work with influencers?",
      "a": "Yes. We find creators that fit your brand and budget, manage the briefs, and reuse the videos in ads."
    },
    {
      "q": "How soon will my Instagram grow?",
      "a": "Content quality usually improves in the first month. Steady growth in reach and followers usually takes 2-3 months of regular posting."
    },
    {
      "q": "Where is your office?",
      "a": "437/8A, Gali No 11, near Shalimar Park, Shahdara, Delhi 110032. You can call or WhatsApp us on +91 80766 25588."
    }
  ],
  "schemaName": "Social Media Marketing Agency in Delhi",
  "serviceType": "Social media marketing: Instagram management, reels, ad creatives and influencer campaigns",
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
  "description": "Social media marketing agency in Delhi for fashion, beauty and food brands: Instagram management, reels, ad creatives and influencer campaigns."
};

export default function Page() {
  return <ServiceLandingPage data={data} />;
}
