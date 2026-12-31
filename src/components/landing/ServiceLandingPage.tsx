import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { landingPages } from "@/lib/landing-pages";

export type LandingData = {
  path: string;
  breadcrumb: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  stats: { value: string; label: string }[];
  servicesHeading: string;
  services: { title: string; text: string; href: string }[];
  resultsHeading: string;
  caseStudies: { brand: string; type: string; result: string; href: string }[];
  stepsHeading: string;
  steps: { title: string; text: string }[];
  faqHeading: string;
  faqs: { q: string; a: string }[];
  schemaName: string;
  serviceType: string;
  description: string;
  areaServed: { "@type": string; name: string }[];
};

const BASE = "https://www.godigitalagency.in";

export function ServiceLandingPage({ data }: { data: LandingData }) {
  const url = `${BASE}${data.path}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.schemaName,
    serviceType: data.serviceType,
    url,
    description: data.description,
    provider: { "@id": `${BASE}/#business` },
    areaServed: data.areaServed,
    audience: { "@type": "BusinessAudience", name: "D2C, ecommerce and retail brands" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: data.servicesHeading,
      itemListElement: data.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title },
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
      { "@type": "ListItem", position: 2, name: data.breadcrumb, item: url },
    ],
  };

  const related = landingPages.filter((p) => p.href !== data.path);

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
              <span className="text-[#0A0A0A]">{data.breadcrumb}</span>
            </div>
            <h1 className="max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-[#0A0A0A] md:text-6xl">
              {data.h1} <span className="text-[#6495ED]">{data.h1Highlight}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">{data.intro}</p>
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
              {data.stats.map((s) => (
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
              {data.servicesHeading}
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {data.services.map((s) => (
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
              {data.resultsHeading}
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {data.caseStudies.map((c) => (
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
              {data.stepsHeading}
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4">
              {data.steps.map((s, i) => (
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
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0A] md:text-5xl">{data.faqHeading}</h2>
            <div className="mt-10 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
              {data.faqs.map((f) => (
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

        {/* Related pages (internal links) */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#6495ED]">Explore</p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0A0A0A] md:text-3xl">
              More services from Go Digital
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 px-5 py-4 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#6495ED] hover:text-[#6495ED]"
                >
                  {p.label} <ArrowUpRight className="h-4 w-4 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
    </>
  );
}
