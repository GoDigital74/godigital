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
    h2: ({ children, value }: any) => <h2 id={value?._key ? `s-${value._key}` : undefined} className="scroll-mt-28 text-3xl md:text-[2.5rem] font-bold tracking-tight leading-tight text-[#0A0A0A] mt-16 mb-6">{children}</h2>,
    h3: ({ children }: any) => <h3 className="text-xl md:text-2xl font-bold tracking-tight text-[#0A0A0A] mt-10 mb-3">{children}</h3>,
    normal: ({ children }: any) => <p className="text-[17px] md:text-lg text-[#1f1f1f] leading-[1.75] mb-6">{children}</p>,
    blockquote: ({ children }: any) => <blockquote className="border-l-4 border-[#6495ED] pl-6 italic text-xl text-gray-600 my-8">{children}</blockquote>,
  },
  list: {
    bullet: ({ children }: any) => <ul className="list-disc pl-6 mb-8 text-[17px] md:text-lg text-[#1f1f1f] leading-[1.7] space-y-3 marker:text-[#6495ED]">{children}</ul>,
    number: ({ children }: any) => <ol className="list-decimal pl-6 mb-8 text-[17px] md:text-lg text-[#1f1f1f] leading-[1.7] space-y-3 marker:text-[#6495ED] marker:font-semibold">{children}</ol>,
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

  const shareUrl = encodeURIComponent(postUrl);
  const shareText = encodeURIComponent(post.title);
  const shareLinks = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`, path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" },
  ];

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
        
        {/* Article Header */}
        <header className="mx-auto max-w-6xl px-6 mb-12">
          <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-[#6495ED] transition-colors mb-10">
            <ArrowLeft className="w-4 h-4" /> Back to Insights
          </Link>
          <p className="text-xs font-bold uppercase tracking-widest text-[#6495ED] mb-5">{post.categories?.[0] || "Insight"}</p>
          <h1 className="text-4xl md:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-[#0A0A0A] leading-[1.08] max-w-5xl">
            {post.title}
          </h1>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <p className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
              <span className="font-semibold text-[#0A0A0A]">{post.author || "Go Digital"}</span>
              <span aria-hidden="true" className="w-1 h-1 rounded-full bg-gray-400" />
              <span>{new Date(post.publishedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
              <span aria-hidden="true" className="w-1 h-1 rounded-full bg-gray-400" />
              <span>{post.readTime || "5 min read"}</span>
            </p>
            <div className="flex items-center gap-2">
              {shareLinks.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${l.label}`} className="w-9 h-9 rounded-full bg-gray-100 text-[#0A0A0A] hover:bg-[#6495ED] hover:text-white flex items-center justify-center transition-colors">
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true"><path d={l.path} /></svg>
                </a>
              ))}
            </div>
          </div>
        </header>

{/* Main Hero Image */}
        {post.imageUrl && (
          <div className="mx-auto max-w-6xl px-6 mb-16">
            {/* Removed the fixed aspect ratio! The container will now perfectly hug the image. */}
            <div className="relative w-full rounded-3xl overflow-hidden flex justify-center bg-gray-50">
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

        {/* Article Body Content */}
        <article className="mx-auto max-w-4xl px-6">
          <div className="prose prose-lg prose-headings:font-sans prose-a:text-[#6495ED] hover:prose-a:text-blue-700 max-w-none">
            {post.body ? (
              <PortableText value={post.body} components={ptComponents} />
            ) : (
              <p className="text-gray-500 italic">No content available for this post.</p>
            )}
          </div>
        </article>

        {/* Call to action */}
        <section className="mx-auto max-w-4xl px-6 mt-20">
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
          <section className="mx-auto max-w-6xl px-6 mt-24">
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
