import { client } from "@/sanity/lib/client";
import WorkClient from "./WorkClient";
import { mergeStudio, type CaseStudy } from "@/lib/work-new";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "D2C & Shopify Case Studies: Brands We Have Grown",
  description: "Real results from 55+ D2C, ecommerce and retail brands, Raymond and Titan Eye among them: Meta & Google Ads, Shopify development and SEO by Go Digital, Delhi.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "D2C & Shopify Case Studies: Brands We Have Grown | Go Digital",
    description: "Real results from 55+ D2C, ecommerce and retail brands, Raymond and Titan Eye among them: Meta & Google Ads, Shopify development and SEO by Go Digital, Delhi.",
    url: "https://www.godigitalagency.in/work",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "D2C & Shopify Case Studies: Brands We Have Grown | Go Digital",
    description: "Real results from 55+ D2C, ecommerce and retail brands, Raymond and Titan Eye among them: Meta & Google Ads, Shopify development and SEO by Go Digital, Delhi.",
    images: ["/og-image.png"],
  },
};
// Fetch data from Sanity on the server
async function getCaseStudies(): Promise<CaseStudy[]> {
  const query = `
    *[_type == "project"] | order(coalesce(date, _createdAt) desc) {
      "id": slug.current,
      "title": brand,
      desc,
      category,
      date,
      services,
      "metrics": cardMetrics[]{value, label},
      "image": coverImage.asset->url,
      "work": {
        "headline": workHeadline,
        "stuck": workStuck,
        "did": workDid,
        "now": workNow,
        "source": workSource,
        "industry": workIndustry,
        "services": workServices,
        "figure": resultFigure,
        "means": resultMeans,
        "pictures": workPictures[]{
          "url": image.asset->url,
          "w": image.asset->metadata.dimensions.width,
          "h": image.asset->metadata.dimensions.height,
          "cap": caption
        },
        "onlyMine": workOnlyMine,
        "ownCover": workOwnCover,
        "hide": workHide
      }
    }
  `;
  return client.fetch(query);
}

// Revalidate the page every 60 seconds to catch new publishes
export const revalidate = 60;

export default async function WorkPage() {
  const caseStudies = await getCaseStudies();
  const { fresh, wall } = mergeStudio(caseStudies);

  // Pass the fetched Sanity data into your animated Client component
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Go Digital client work",
    itemListElement: [
      ...fresh.map((b) => ({ name: b.headline ? `${b.name}: ${b.headline}` : b.name, path: `/work/${b.id}` })),
      ...wall.map((w) => ({ name: `${w.name}: ${w.headline}`, path: w.slug ? `/work/${w.slug}` : `/work#${w.id}` })),
    ].map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: x.name,
      url: `https://www.godigitalagency.in${x.path}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd).replace(/</g, "\\u003c") }}
      />
      <WorkClient initialCaseStudies={caseStudies} />
    </>
  );
}
