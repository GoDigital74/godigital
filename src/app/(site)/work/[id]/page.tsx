import { client } from "@/sanity/lib/client";
import { notFound } from "next/navigation";
import ProjectTemplate, { type Neighbour, type Project } from "./ProjectTemplate";
import type { Metadata } from "next";

export const revalidate = 60;

const SITE = "https://www.godigitalagency.in";

// SEO: keyword-rich title that stays readable in Google (about 60 characters)
function buildTitle(brand: string, desc?: string) {
  const withDesc = desc ? `${brand} Case Study: ${desc}` : "";
  if (withDesc && withDesc.length <= 62) return `${withDesc} | Go Digital`;
  return `${brand} Case Study: Strategy & Results | Go Digital`;
}

function buildDescription(brand: string, desc?: string) {
  const what = desc || "growth marketing";
  return `How Go Digital, a Delhi digital marketing & Shopify agency, delivered ${what} for ${brand}. See the strategy, execution and results, then book a free growth call.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const query = `*[_type == "project" && slug.current == $id][0]{
    brand,
    desc,
    seoTitle,
    seoDescription,
    "imageUrl": coverImage.asset->url
  }`;
  const project = await client.fetch(query, { id });

  if (!project) {
    return { title: { absolute: "Case Study Not Found | Go Digital" } };
  }

  const title = project.seoTitle || buildTitle(project.brand, project.desc);
  const description = project.seoDescription || buildDescription(project.brand, project.desc);
  const url = `${SITE}/work/${id}`;
  const images = project.imageUrl ? [project.imageUrl] : ["/og-image.png"];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

// Note the updated type: params is a Promise
export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  // 1. Await the params object to extract the ID safely
  const { id } = await params;

  // 2. Fetch the dynamically managed project from Sanity
  const query = `*[_type == "project" && slug.current == $id][0]{
    ...,
    "slug": slug.current,
    "bannerImage": bannerImage.asset->url,
    "bannerFile": bannerImage.asset->originalFilename,
    "coverImage": coverImage.asset->url,
    "paint": coverImage.asset->metadata.palette.dominant{background, foreground},
    "ownCover": workOwnCover,

    "videoUrl": video,

    "images": images[defined(image.asset)]{
      title,
      desc,
      "url": image.asset->url,
      "w": image.asset->metadata.dimensions.width,
      "h": image.asset->metadata.dimensions.height,
      "file": image.asset->originalFilename
    }
  }`;

  // Every brand on the wall, to know which one comes next
  const othersQuery = `*[_type == "project" && defined(slug.current) && defined(brand) && workHide != true] | order(coalesce(date, _createdAt) desc){
    "slug": slug.current,
    brand,
    desc,
    "coverImage": coverImage.asset->url,
    "paint": coverImage.asset->metadata.palette.dominant{background, foreground},
    "ownCover": workOwnCover
  }`;

  const [project, all] = await Promise.all([client.fetch<Project | null>(query, { id }), client.fetch<Neighbour[]>(othersQuery)]);

  // 3. If Sanity doesn't have the data, throw a clean 404
  if (!project) {
    notFound();
  }

  // SEO only (no visual change): case study + breadcrumb structured data
  const url = `${SITE}/work/${id}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#casestudy`,
        name: `${project.brand} Case Study`,
        headline: project.seoTitle || buildTitle(project.brand, project.desc ?? undefined).replace(" | Go Digital", ""),
        description: project.seoDescription || buildDescription(project.brand, project.desc ?? undefined),
        url,
        genre: "Case study",
        about: project.desc || "Digital marketing case study",
        ...(project.bannerImage ? { image: project.bannerImage } : {}),
        author: { "@type": "Organization", name: "Go Digital", url: SITE },
        publisher: { "@type": "Organization", name: "Go Digital", url: SITE },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Our Work", item: `${SITE}/work` },
          { "@type": "ListItem", position: 3, name: `${project.brand} Case Study`, item: url },
        ],
      },
    ],
  };

  // 4. Render the purely dynamic template
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ProjectTemplate project={project} all={all ?? []} />
    </>
  );
}
