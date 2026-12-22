import { client } from "@/sanity/lib/client";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PortableText } from "@portabletext/react";
import urlBuilder from "@sanity/image-url";
import type { Metadata } from "next"; // <-- ADD THIS TO YOUR IMPORTS

export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}): Promise<Metadata> {
  const resolvedParams = await params;

  // Fetch just the SEO data we need for the head tags
  const query = `
    *[_type == "post" && slug.current == $slug][0] {
      title,
      seoTitle,
      seoDescription,
      "excerpt": pt::text(body[0..1]) // Grabs plain text from the first paragraph
    }
  `;
  
  const post = await client.fetch(query, { slug: resolvedParams.slug });

  if (!post) {
    return { title: { absolute: "Post Not Found | Go Digital" } };
  }

  const rawDescription =
    post.seoDescription || post.excerpt || "Read the latest D2C, Shopify and Meta Ads insights and strategies from Go Digital.";
  const description =
    rawDescription.length > 160 ? rawDescription.slice(0, 157).trimEnd() + "..." : rawDescription;
  const pageTitle = post.seoTitle || post.title;

  return {
    title: { absolute: `${pageTitle} | Go Digital` },
    description,
    alternates: {
      canonical: `https://www.godigitalagency.in/insights/${resolvedParams.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: `https://www.godigitalagency.in/insights/${resolvedParams.slug}`,
      type: "article",
      // Note: We don't need to specify 'images' here because your opengraph-image.tsx
      // file automatically handles it for this route!
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
    },
  };
}

// Helper to generate image URLs for inline Sanity images
const builder = urlBuilder(client);
function urlFor(source: any) {
  return builder.image(source);
}

// Custom components to perfectly style Sanity Rich Text
const ptComponents = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset?._ref) return null;
     return (
        // Changed to a responsive aspect ratio instead of fixed heights
        <div className="relative w-full aspect-[16/9] md:aspect-[2/1] my-10 rounded-2xl overflow-hidden shadow-sm border border-gray-100 bg-gray-50">
          <Image
            src={urlFor(value).url()}
            alt={value.alt || "Blog image"}
            fill
            // CHANGED: object-cover is now object-contain
            className="object-contain p-2"
          />
        </div>
      );
    },
  },
  block: {
    // Body "h1" blocks render as <h2> so each post keeps a single <h1> (its title).
    h1: ({ children, value }: any) => <h2 id={value?._key ? `s-${value._key}` : undefined} className="scroll-mt-28 text-3xl md:text-4xl font-bold tracking-tight text-[#0A0A0A] mt-14 mb-5">{children}</h2>,
    h2: ({ children, value }: any) => <h2 id={value?._key ? `s-${value._key}` : undefined} className="scroll-mt-28 text-2xl md:text-3xl font-bold tracking-tight text-[#0A0A0A] mt-14 mb-5">{children}</h2>,
    h3: ({ children }: any) => <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[#0A0A0A] mt-10 mb-3">{children}</h3>,
    normal: ({ children }: any) => <p className="text-lg text-gray-700 leading-relaxed mb-6">{children}</p>,
    blockquote: ({ children }: any) => <blockquote className="border-l-4 border-[#6495ED] pl-6 italic text-xl text-gray-600 my-8">{children}</blockquote>,
  },
  list: {
    bullet: ({ children }: any) => <ul className="list-disc pl-6 mb-8 text-lg text-gray-700 space-y-3 marker:text-[#6495ED]">{children}</ul>,
    number: ({ children }: any) => <ol className="list-decimal pl-6 mb-8 text-lg text-gray-700 space-y-3 marker:text-[#6495ED] marker:font-semibold">{children}</ol>,
  },
  marks: {
    strong: ({ children }: any) => <strong className="font-bold text-[#0A0A0A]">{children}</strong>,
    em: ({ children }: any) => <em className="italic">{children}</em>,
    link: ({ children, value }: any) => {
      const rel = !value.href.startsWith('/') ? 'noreferrer noopener' : undefined;
      return <a href={value.href} rel={rel} className="text-[#6495ED] underline underline-offset-4 font-semibold">{children}</a>;
    },
  },
};

export const revalidate = 60;

// FIXED: params must be typed as a Promise in Next.js 15+
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  
  // FIXED: Await the params before trying to read the slug
  const resolvedParams = await params;

  // Fetch specific post by slug
  const query = `
    *[_type == "post" && slug.current == $slug][0] {
      title,
      author,
      readTime,
      categories,
      publishedAt,
      "imageUrl": mainImage.asset->url,
      "imageAlt": mainImage.alt,
      seoDescription,
      _updatedAt,
      body
    }
  `;
  
  // Pass the resolved slug into the query
  const post = await client.fetch(query, { slug: resolvedParams.slug });

  if (!post) {
    notFound();
  }

  // Table of contents from the post's H2 headings
  const toc: { id: string; text: string }[] = (post.body || [])
    .filter((b: any) => b?._type === "block" && (b.style === "h2" || b.style === "h1") && b._key)
    .map((b: any) => ({ id: `s-${b._key}`, text: (b.children || []).map((c: any) => c.text).join("") }))
    .filter((t: { text: string }) => t.text.trim().length > 0);

  // Latest other posts for the "Keep reading" section
  const related: { title: string; slug: string; imageUrl?: string; category?: string; readTime?: string }[] =
    await client.fetch(
      `*[_type == "post" && defined(slug.current) && slug.current != $slug] | order(publishedAt desc)[0...3] {
        title, "slug": slug.current, "imageUrl": mainImage.asset->url, "category": categories[0], readTime
      }`,
      { slug: resolvedParams.slug }
    );

  const postUrl = `https://www.godigitalagency.in/insights/${resolvedParams.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || undefined,
    image: post.imageUrl ? [post.imageUrl] : undefined,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt || post.publishedAt,
    author:
      !post.author || post.author === "Aman Agarwal"
        ? { "@type": "Person", "@id": "https://www.godigitalagency.in/about#aman-agarwal", name: "Aman Agarwal", url: "https://www.godigitalagency.in/about" }
        : { "@type": "Person", name: post.author },
    publisher: {
      "@type": "Organization",
      "@id": "https://www.godigitalagency.in/#business",
      name: "Go Digital",
      logo: { "@type": "ImageObject", url: "https://www.godigitalagency.in/icon.png" },
    },
    isPartOf: { "@id": "https://www.godigitalagency.in/#website" },
    mainEntityOfPage: postUrl,
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.godigitalagency.in/" },
      { "@type": "ListItem", position: 2, name: "Insights", item: "https://www.godigitalagency.in/insights" },
      { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <main className="min-h-screen bg-white pt-32 pb-24">
        
        {/* Back Button */}
        <div className="mx-auto max-w-3xl px-6 mb-10">
          <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-[#6495ED] transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Insights
          </Link>
        </div>

        {/* Article Header */}
        <header className="mx-auto max-w-3xl px-6 mb-12">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#6495ED] mb-6">
            <span>{post.categories?.[0] || "Insight"}</span>
            <span className="text-gray-300">•</span>
            <span className="text-gray-500">{post.readTime || "5 min read"}</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#0A0A0A] leading-[1.1] mb-8">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
            <div className="w-11 h-11 shrink-0 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center text-sm font-bold">GD</div>
            <div>
              <p className="text-sm font-bold text-[#0A0A0A]">{post.author || "GoDigital Team"}</p>
              <p className="text-xs font-medium text-gray-500 mt-1">
                {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
          </div>
        </header>

{/* Main Hero Image */}
        {post.imageUrl && (
          <div className="mx-auto max-w-5xl px-6 mb-16">
            {/* Removed the fixed aspect ratio! The container will now perfectly hug the image. */}
            <div className="relative w-full rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex justify-center bg-white">
              <Image 
                src={post.imageUrl} 
                alt={post.imageAlt || post.title} 
                // The Next.js trick for images with unknown/varying aspect ratios:
                width={0}
                height={0}
                sizes="100vw"
                priority
                className="w-full h-auto"
              />
            </div>
          </div>
        )}

        {/* Table of Contents */}
        {toc.length > 2 && (
          <nav aria-label="Table of contents" className="mx-auto max-w-3xl px-6 mb-14">
            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#6495ED] mb-4">In this article</p>
              <ul className="space-y-2.5">
                {toc.map((t) => (
                  <li key={t.id} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-[#6495ED]" />
                    <a href={`#${t.id}`} className="text-[15px] leading-relaxed text-gray-700 hover:text-[#6495ED] transition-colors">{t.text}</a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        )}

        {/* Article Body Content */}
        <article className="mx-auto max-w-3xl px-6">
          <div className="prose prose-lg prose-headings:font-sans prose-a:text-[#6495ED] hover:prose-a:text-blue-700 max-w-none">
            {post.body ? (
              <PortableText value={post.body} components={ptComponents} />
            ) : (
              <p className="text-gray-500 italic">No content available for this post.</p>
            )}
          </div>
        </article>

        {/* Call to action */}
        <section className="mx-auto max-w-3xl px-6 mt-16">
          <div className="rounded-3xl bg-[#0A0A0A] text-white p-8 md:p-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#6495ED] mb-4">Free growth audit</p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight mb-4">Want this done for your brand?</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Book a free 30-minute call. We&apos;ll review your store, ads and funnel and give you a clear list of what to fix first. 350+ brands, including Raymond, have grown with Go Digital.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="https://calendly.com/godigital74/30min" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#6495ED] px-6 py-3 font-semibold text-white hover:bg-[#5080d8] transition-colors">
                Book a free audit call
              </a>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 font-semibold text-white hover:bg-white/10 transition-colors">
                Contact us
              </Link>
            </div>
          </div>
        </section>

        {/* Keep reading */}
        {related?.length > 0 && (
          <section className="mx-auto max-w-5xl px-6 mt-20">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0A0A0A] mb-8">Keep reading</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={`/insights/${r.slug}`} className="group rounded-2xl overflow-hidden border border-gray-100 bg-white hover:shadow-lg transition-shadow">
                  {r.imageUrl && (
                    <Image src={r.imageUrl} alt={r.title} width={600} height={338} className="w-full aspect-[16/9] object-cover" />
                  )}
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#6495ED] mb-2">{r.category || "Insight"}</p>
                    <p className="font-semibold text-[#0A0A0A] leading-snug group-hover:text-[#6495ED] transition-colors">{r.title}</p>
                    {r.readTime && <p className="text-xs text-gray-500 mt-3">{r.readTime}</p>}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

      </main>
    </>
  );
}
