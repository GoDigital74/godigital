import Link from "next/link";

const services = [
  {
    title: "Performance Marketing",
    text: "Meta Ads (Facebook & Instagram) and Google Ads built around ROAS and profit, not vanity metrics. Full-funnel campaigns, creative testing and weekly reporting.",
    href: "/solutions/growth-systems",
  },
  {
    title: "Shopify & Ecommerce",
    text: "Shopify store development, migrations and speed optimisation, plus Amazon marketplace growth, so the traffic you pay for actually converts.",
    href: "/solutions/commerce-systems",
  },
  {
    title: "SEO & Local SEO",
    text: "Technical SEO, content and Google Business Profile optimisation that brings high-intent leads from Google search and Maps month after month.",
    href: "/solutions/growth-systems",
  },
  {
    title: "Social Media & Branding",
    text: "Social media management, ad creatives, brand identity and influencer campaigns that build trust and recall for D2C and retail brands.",
    href: "/solutions/brand-systems",
  },
];

const faqs = [
  {
    q: "What does GoDigital do?",
    a: "GoDigital is a digital marketing agency in Delhi that helps D2C, ecommerce and retail brands grow through performance marketing (Meta Ads and Google Ads), Shopify development, SEO and social media. We have worked with 350+ brands across fashion, beauty, jewellery, food & beverage, healthcare and hospitality.",
  },
  {
    q: "Where is GoDigital located?",
    a: "Our office is at 437/8A, Gali No 11, near Shalimar Park, Shahdara, Delhi 110032. We work with brands across Delhi NCR and the rest of India, and with clients in the UK, UAE and USA.",
  },
  {
    q: "How much does digital marketing cost for a D2C brand?",
    a: "It depends on your goals, ad budget and the services you need. Most brands start with a monthly management retainer plus their own ad spend. Book a free strategy call and we will recommend a plan that fits your budget.",
  },
  {
    q: "How soon can I see results from Meta Ads or Google Ads?",
    a: "Paid ads can start bringing orders and leads within the first 1-2 weeks, and campaigns usually stabilise after 4-6 weeks of testing creatives and audiences. SEO is slower and typically shows meaningful growth in 3-6 months.",
  },
  {
    q: "Do you work with Shopify stores?",
    a: "Yes. We build, redesign and migrate Shopify stores, fix slow page speed and improve conversion rates, and we run ads that send traffic to those stores.",
  },
];

export function ServicesFaq() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="bg-white px-6 py-24 font-sora md:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#6495ED]">
          What we do
        </p>
        <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-[#0A0A0A] md:text-5xl">
          Digital marketing services for brands that want to grow
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group rounded-2xl border border-gray-200 p-8 transition-colors hover:border-[#6495ED]"
            >
              <h3 className="text-xl font-bold text-[#0A0A0A] group-hover:text-[#6495ED]">
                {s.title}
              </h3>
              <p className="mt-3 leading-relaxed text-gray-600">{s.text}</p>
            </Link>
          ))}
        </div>

        <h2 className="mt-24 text-3xl font-bold tracking-tight text-[#0A0A0A] md:text-4xl">
          Frequently asked questions
        </h2>
        <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-[#0A0A0A]">
                {f.q}
                <span className="text-2xl text-[#6495ED] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-4xl leading-relaxed text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
