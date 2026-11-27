import type { Metadata } from "next";
import Link from "next/link";
import { getBlogs } from "./_lib/api";
import { fmtDate } from "./_lib/safe";


export async function generateMetadata(): Promise<Metadata> {
  const list = await getBlogs(0, 1);
  const name = list?.site.name ?? "Blog";
  return { title: `${name} Blog`, description: `Latest articles from ${name}.`, alternates: { canonical: list ? `${list.site.websiteUrl}/blog` : undefined } };
}

export default async function BlogIndexPage() {
  const list = await getBlogs(0, 24);
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-4xl font-extrabold text-slate-900">Blog</h1>
      {!list?.items.length && <p className="mt-6 text-slate-500">No articles yet — check back soon.</p>}
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {list?.items.map((b) => (
          <Link key={b.slug} href={`/blog/${b.slug}`} className="group block overflow-hidden rounded-3xl border border-slate-200 transition hover:shadow-lg">
            {b.coverImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.coverImageUrl} alt={b.coverImageAlt ?? ""} loading="lazy" className="aspect-[16/9] w-full object-cover" />
            )}
            <div className="p-6">
              {b.category && <p className="text-xs font-bold uppercase tracking-widest text-slate-400">{b.category}</p>}
              <h2 className="mt-1 text-xl font-bold text-slate-900 group-hover:underline">{b.title}</h2>
              {b.excerpt && <p className="mt-2 line-clamp-3 text-sm text-slate-600">{b.excerpt}</p>}
              <p className="mt-4 text-xs text-slate-400">{fmtDate(b.publishedAt)} · {b.readingTimeMinutes} min read</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
