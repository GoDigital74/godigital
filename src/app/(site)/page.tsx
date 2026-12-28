// import { Header } from "@/components/layout/Header";
// import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { LogoWall } from "@/components/sections/LogoWall";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Industries } from "@/components/sections/Industries";
import { Insights } from "@/components/sections/Insights";
import { WhyUs } from "@/components/sections/WhyUs";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { GlobalPresence } from "@/components/sections/GlobalPresence";
import { AllLogos } from "@/components/sections/AllLogos";
import { Showreel } from "@/components/sections/Showreel";

// 1. IMPORT YOUR SANITY CLIENT
import { client } from "@/sanity/lib/client";

// 2. SET REVALIDATION TIME
export const revalidate = 60; 

// Fetch ALL insights posts
async function getRecentPosts() {
  const query = `
    *[_type == "post"] | order(publishedAt desc) {
      "id": _id,
      title,
      "slug": slug.current,
      author,
      readTime,
      categories,
      publishedAt,
      "image": mainImage.asset->url
    }
  `;
  return client.fetch(query);
}

// Big brands always come first, in this order; the rest follow, newest first
const PINNED_BRANDS = ["raymond", "titan eye", "sita ram diwan chand", "sethi watch"];
function pinBigBrandsFirst<T extends { brand?: string }>(projects: T[]): T[] {
  const rank = (p: T) => {
    const b = (p.brand || "").toLowerCase();
    const i = PINNED_BRANDS.findIndex((name) => b.startsWith(name));
    return i === -1 ? PINNED_BRANDS.length : i;
  };
  return projects
    .map((p, i) => ({ p, i }))
    .sort((x, y) => rank(x.p) - rank(y.p) || x.i - y.i)
    .map(({ p }) => p);
}

// Fetch ALL projects
async function getFeaturedProjects() {
  const query = `
    *[_type == "project"] | order(_createdAt desc) {
      "id": slug.current,
      brand,
      "industry": category,
      "result": desc,
      "image": bannerImage.asset->url
    }
  `;
  const projects = await client.fetch<
    { id: string; brand: string; industry: string; result: string; image: string }[]
  >(query);
  return pinBigBrandsFirst(projects);
}

// 3. MAKE THE PAGE ASYNC
export default async function HomePage() {
  
  // A. Fetch the Logos
  const logosQuery = `*[_type == "partner"]{
    _id,
    name,
    "logoUrl": logo.asset->url
  }`;
  const sanityLogos = await client.fetch(logosQuery);

  // B. Fetch the Data
  const recentPosts = await getRecentPosts();
  const featuredProjects = await getFeaturedProjects();

  return (
    <>
      <div className="relative z-10 bg-[#f8fafc]">
        {/* <Header /> */}
        <main>
          <Showreel>
            <Hero />
          </Showreel>
          <FeaturedWork projects={featuredProjects} /> 
          <GlobalPresence />
          <LogoWall /> 
          <Industries /> 
          <AllLogos sanityLogos={sanityLogos} />
          <Insights posts={recentPosts} />
          <WhyUs />
          <FinalCTA />
        </main>
      </div>
      {/* <Footer /> */}
    </>
  );
}
