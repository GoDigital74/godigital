import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { FinalCTA } from "@/components/sections/FinalCTA";

const PAGE_URL = "https://www.godigitalagency.in/digital-marketing-agency-in-delhi";
const TITLE = "Digital Marketing Agency in Delhi for D2C & Ecommerce Brands | Go Digital";
const DESCRIPTION =
  "Go Digital is a digital marketing agency in Delhi (Shahdara) for D2C, ecommerce and retail brands: Meta & Google Ads, Shopify development, SEO and social media. 55+ brands, including Raymond and Titan Eye+.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const stats = [
  { value: "55+", label: "brands worked with, including Raymond and Titan Eye+" },
  { value: "₹1 Cr+", label: "revenue from Titan Eye+ stores in a single month" },
  { value: "4X", label: "monthly revenue growth for Gabru (₹2.5L to ₹10L+)" },
];

const services = [
  {
    title: "Performance Marketing (Meta & Google Ads)",
    text: "Meta Ads (Facebook and Instagram) and Google Ads for Delhi brands, built around ROAS, cost per order and profit. Full-funnel campaigns, creative testing, Pixel and Conversions API tracking, and weekly reporting.",
    href: "/solutions/growth-systems",
  },
  {
    title: "Shopify Development",
    text: "New Shopify stores, redesigns and migrations from WooCommerce, with speed, checkout and conversion fixes, so the traffic you pay for turns into orders.",
    href: "/solutions/commerce-systems",
  },
  {
    title: "SEO & Local SEO",
    text: "Technical SEO, content and Google Business Profile work that brings high-intent searches from Google, Maps and AI assistants, month after month.",
    href: "/solutions/growth-systems",
  },
  {
    title: "Social Media Marketing",
    text: "Social media management, reels, ad creatives and influencer campaigns for fashion, beauty, food and lifestyle brands across Delhi NCR.",
    href: "/solutions/brand-systems",
  },
];

const caseStudies = [
  {
    brand: "Titan Eye+",
    type: "Retail, hyperlocal ads",
    result: "₹1 Cr+ revenue from the stores in one month",
    href: "/work/titan-eye",
  },
  {
    brand: "Raymond",
    type: "Retail, store footfall campaigns",
    result: "₹25 lakh+ from one store in 30 days",
    href: "/work/raymond",
  },
  {
    brand: "Gabru",
    type: "Men's grooming, Shopify + Amazon",
    result: "Monthly revenue from ₹2.5 lakh to ₹10 lakh+",
    href: "/work/Gabru",
  },
  {
    brand: "Sethi Watch Company",
    type: "Watches, website + Meta & Google Ads",
    result: "A consistent 5X return on ad spend",
    href: "/work/sethi-watch-company",
  },
];

const steps = [
  {
    title: "Free strategy call",
    text: "30 minutes on your brand, current numbers, budget and goals. We tell you honestly what we would fix first.",
  },
  {
    title: "Audit and 90-day plan",
    text: "We review your ads, website, tracking and Instagram, and share a 90-day plan with clear targets.",
  },
  {
    title: "Launch in 2 weeks",
    text: "Tracking fixed, first creatives live and campaigns running, with one point of contact on WhatsApp.",
  },
  {
    title: "Weekly reporting",
    text: "Every week: spend, orders, cost per order and ROAS, plus what we are testing next.",
  },
];

const faqs = [
  {
    q: "Which is the best digital marketing agency in Delhi for D2C brands?",
    a: "The best agency is the one that has grown brands like yours and can show the numbers. Go Digital is a Delhi agency based in Shahdara, East Delhi, that works only with D2C, ecommerce and retail brands. Results include Titan Eye+ (₹1 crore+ from the stores in one month), Raymond (₹25 lakh+ from one store in 30 days) and Gabru (₹2.5 lakh to ₹10 lakh+ a month).",
  },
  {
    q: "What services does Go Digital offer in Delhi?",
    a: "Performance marketing on Meta and Google Ads, Shopify store development, SEO and local SEO, and social media marketing. One team handles the store, the ads and the tracking.",
  },
  {
    q: "How much does a digital marketing agency charge in Delhi?",
    a: "Go Digital works on a fixed monthly retainer or a fixed project fee, agreed after a free strategy call. Your ad budget is paid separately to Meta or Google. We do not work on commission-only or revenue-share terms.",
  },
  {
    q: "Where is Go Digital's office in Delhi?",
    a: "437/8A, Gali No 11, near Shalimar Park, Shahdara, Delhi 110032. You can call or WhatsApp us on +91 80766 25588.",
  },
  {
    q: "Do you work with brands outside Delhi?",
    a: "Yes. We work with brands across Delhi NCR (Noida, Gurgaon, Ghaziabad) and the rest of India, and with brands selling in Dubai/UAE, the UK, the US and Australia.",
  },
  {
    q: "How soon will I see results?",
    a: "Paid ads usually start bringing orders or leads in the first 1-2 weeks and settle after 4-6 weeks of creative and audience testing. SEO takes longer, usually 3-6 months for clear growth.",
  },
  {
    q: "Do you build and manage Shopify stores?",
    a: "Yes. We build new Shopify stores, redesign and migrate existing ones, fix page speed and checkout, and run the ads that send traffic to them. Label Dua and Gabru are two of our Shopify projects.",
  },
  {
    q: "Which kinds of brands are the best fit?",
    a: "Established or funded D2C and ecommerce brands that already sell online or run ads, retail brands that want more store footfall, and new brands launched by larger companies.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Marketing Agency in Delhi",
  serviceType: "Digital marketing: performance marketing, Shopify development, SEO and social media marketing",
  url: PAGE_URL,
  description: DESCRIPTION,
  provider: { "@id": "https://www.godigitalagency.in/#business" },
  areaServed: [
    { "@type": "City", name: "Delhi" },
    { "@type": "Place", name: "Delhi NCR" },
  ],
  audience: { "@type": "BusinessAudience", name: "D2C, ecommerce and retail brands" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital marketing services in Delhi",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title },
    })),
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.godigitalagency.in/" },
    { "@type": "ListItem", position: 2, name: "Digital Marketing Agency in Delhi", item: PAGE_URL },
  ],
};

export default function DigitalMarketingAgencyDelhiPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <main className="min-h-screen bg-white font-sora">
        {/* Hero */}
        <section className="bg-[#f8fafc] px-6 pb-20 pt-36 md:pb-28 md:pt-44">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 flex items-center gap-2 text-xs font-medium text-gray-500 sm:text-sm">
              <Link href="/" className="transition-colors hover:text-[#6495ED]">Home</Link>
              <span>/</span>
              <span className="text-[#0A0A0A]">Digital Marketing Agency in Delhi</span>
            </div>
            <h1 className="max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-[#0A0A0A] md:text-6xl">
              Digital Marketing Agency in Delhi for{" "}
              <span className="text-[#6495ED]">D2C & Ecommerce Brands</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
              Go Digital is a Delhi digital marketing agency based in Shahdara, East Delhi. We grow D2C,
              ecommerce and retail brands with Meta and Google Ads, Shopify stores, SEO and social media,
              on a fixed monthly fee.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="https://calendly.com/godigital74/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#6495ED] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
              >
                Book a free 30-minute call <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] transition-colors hover:text-[#6495ED]"
              >
                See our work <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.value} className="rounded-2xl border border-gray-200 bg-white p-6">
                  <p className="text-3xl font-bold text-[#0A0A0A] md:text-4xl">{s.value}</p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="px-6 py-24 md:py-28">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#6495ED]">What we do</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-[#0A0A0A] md:text-5xl">
              Digital marketing services in Delhi
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {services.map((s) => (
                <Link
                  key={s.title}
                  href={s.href}
                  className="group rounded-2xl border border-gray-200 p-8 transition-colors hover:border-[#6495ED]"
                >
                  <h3 className="text-xl font-bold text-[#0A0A0A]">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-gray-600">{s.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#6495ED]">
                    Learn more <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="bg-[#0A0A0A] px-6 py-24 md:py-28">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#6495ED]">Results</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white md:text-5xl">
              What we have done for brands like yours
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {caseStudies.map((c) => (
                <Link
                  key={c.brand}
                  href={c.href}
                  className="group rounded-2xl border border-white/15 p-8 transition-colors hover:border-[#6495ED]"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">{c.type}</p>
                  <h3 className="mt-3 text-2xl font-bold text-white">{c.brand}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-[#6495ED]">{c.result}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white/80 group-hover:text-white">
                    Read the case study <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="px-6 py-24 md:py-28">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#6495ED]">How we work</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-[#0A0A0A] md:text-5xl">
              From first call to weekly growth
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4">
              {steps.map((s, i) => (
                <div key={s.title} className="rounded-2xl border border-gray-200 p-6">
                  <p className="text-sm font-bold text-[#6495ED]">0{i + 1}</p>
                  <h3 className="mt-3 text-lg font-bold text-[#0A0A0A]">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#f8fafc] px-6 py-24 md:py-28">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#6495ED]">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0A] md:text-5xl">
              Questions about hiring a digital marketing agency in Delhi
            </h2>
            <div className="mt-10 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
              {faqs.map((f) => (
                <details key={f.q} className="group p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold text-[#0A0A0A]">
                    {f.q}
                    <Plus className="h-5 w-5 shrink-0 text-[#6495ED] transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="mt-4 leading-relaxed text-gray-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
    </>
  );
}
