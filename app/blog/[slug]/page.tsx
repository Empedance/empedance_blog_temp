import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlog, getSlugs } from "../_lib/api";
import { jsonLd, safeHref, slugId } from "../_lib/safe";
import { BlogHero } from "../_components/Hero";
import { Blocks } from "../_components/Blocks";
import type { Block } from "../_lib/types";

type Props = { params: Promise<{ slug: string }> };

// Pre-render known posts at build time; new posts are rendered on first request, then cached (ISR).
export async function generateStaticParams() {
  return (await getSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(decodeURIComponent(slug));
  if (!blog) return { title: "Not found", robots: { index: false, follow: false } };
  const s = blog.seo;
  const images = s.ogImageUrl ? [{ url: s.ogImageUrl, alt: s.ogImageAlt ?? blog.title }] : undefined;
  return {
    title: { absolute: s.title },
    description: s.description,
    keywords: s.keywords.length ? s.keywords : undefined,
    authors: blog.authorName ? [{ name: blog.authorName }] : undefined,
    alternates: { canonical: s.canonicalUrl },
    robots: { index: !s.robots.includes("noindex"), follow: !s.robots.includes("nofollow") },
    openGraph: {
      type: s.ogType === "website" ? "website" : "article",
      title: s.ogTitle, description: s.ogDescription, url: s.canonicalUrl, siteName: blog.site.name, images,
      ...(s.ogType !== "website" && { publishedTime: blog.publishedAt, modifiedTime: blog.updatedAt, authors: blog.authorName ? [blog.authorName] : undefined, tags: blog.tags }),
    },
    twitter: { card: s.twitterCard === "summary" ? "summary" : "summary_large_image", title: s.ogTitle, description: s.ogDescription, images: s.ogImageUrl ? [s.ogImageUrl] : undefined },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const blog = await getBlog(decodeURIComponent(slug));
  if (!blog) notFound();

  const blocks: Block[] = blog.content.blocks ?? [];
  const settings = blog.content.settings ?? {};
  const width = { narrow: "max-w-xl", normal: "max-w-2xl", wide: "max-w-4xl" }[settings.contentWidth ?? "normal"];
  const headings = blocks.filter((b): b is Extract<Block, { type: "heading" }> => b.type === "heading" && b.level === 2);
  const faqs = blocks.flatMap((b) => (b.type === "faq" ? b.items : [])).filter((f) => f.question && f.answer);
  const url = blog.seo.canonicalUrl;
  const image = blog.seo.ogImageUrl;

  const graph: unknown[] = [
    {
      "@context": "https://schema.org", "@type": "BlogPosting", headline: blog.seo.title, description: blog.seo.description,
      mainEntityOfPage: url, url, datePublished: blog.publishedAt, dateModified: blog.updatedAt, inLanguage: blog.language ?? undefined,
      image: image ? [image] : undefined, keywords: blog.seo.keywords.join(", ") || undefined,
      author: blog.authorName ? { "@type": "Person", name: blog.authorName } : { "@type": "Organization", name: blog.site.name },
      publisher: { "@type": "Organization", name: blog.site.name, url: blog.site.websiteUrl },
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: blog.site.websiteUrl },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${blog.site.websiteUrl}/blog` },
        { "@type": "ListItem", position: 3, name: blog.title, item: url },
      ],
    },
  ];
  if (faqs.length)
    graph.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) });
  if (blog.seo.customJsonLd) {
    try { graph.push(JSON.parse(blog.seo.customJsonLd)); } catch { /* ignore invalid custom JSON-LD */ }
  }

  const shareUrl = encodeURIComponent(url);
  const shareTitle = encodeURIComponent(blog.title);

  return (
    <article>
      {graph.map((g, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(g) }} />)}
      <BlogHero blog={blog} />

      <div className={`mx-auto px-6 py-12 ${width}`}>
        {settings.showToc !== false && headings.length >= 3 && (
          <nav aria-label="Table of contents" className="mb-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <p className="font-bold text-slate-900">In this article</p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-slate-600">
              {headings.map((h) => <li key={h.id}><a href={`#${slugId(h.text)}`} className="hover:underline">{h.text}</a></li>)}
            </ol>
          </nav>
        )}

        <Blocks blocks={blocks} />

        {settings.showAuthorBox && blog.authorName && (
          <aside className="mt-14 flex items-start gap-4 rounded-2xl bg-slate-50 p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-lg font-bold text-white" style={{ background: "var(--blog-accent)" }}>{blog.authorName.slice(0, 1)}</span>
            <div><p className="font-bold text-slate-900">Written by {blog.authorName}</p>{settings.authorBio && <p className="mt-1 text-sm text-slate-600">{settings.authorBio}</p>}</div>
          </aside>
        )}

        {settings.showShare !== false && (
          <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6 text-sm">
            <span className="font-semibold text-slate-700">Share:</span>
            {[["X", `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`], ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`], ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`], ["WhatsApp", `https://wa.me/?text=${shareTitle}%20${shareUrl}`]].map(([n, href]) => (
              <a key={n} href={safeHref(href)} target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-200 px-4 py-1.5 hover:bg-slate-50">{n}</a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
