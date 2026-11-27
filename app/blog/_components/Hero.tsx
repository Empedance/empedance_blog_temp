import type { Blog } from "../_lib/types";
import { fmtDate, safeHref } from "../_lib/safe";

export function BlogHero({ blog }: { blog: Blog }) {
  const h = { layout: "centered" as const, ...(blog.content.hero ?? {}) };
  const title = h.headline || blog.title;
  const meta = [
    h.showCategory !== false && blog.category,
    h.showAuthor !== false && blog.authorName,
    h.showDate !== false && fmtDate(blog.publishedAt),
    h.showReadingTime !== false && `${blog.readingTimeMinutes} min read`,
  ].filter(Boolean).join("  ·  ");
  const cta = h.ctaLabel && safeHref(h.ctaUrl) ? (
    <a href={safeHref(h.ctaUrl)} className="mt-6 inline-block rounded-xl px-6 py-3 text-sm font-bold text-white" style={{ background: "var(--blog-accent)" }}>{h.ctaLabel}</a>
  ) : null;
  const eyebrow = h.eyebrow && <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--blog-accent)" }}>{h.eyebrow}</p>;
  const img = h.imageUrl; // eslint-disable-next-line @next/next/no-img-element

  if (h.layout === "overlay" && img)
    return (
      <header className="relative flex min-h-[26rem] items-end bg-slate-900 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt={h.imageAlt || ""} className="absolute inset-0 h-full w-full object-cover opacity-60" fetchPriority="high" />
        <div className="relative mx-auto w-full max-w-5xl px-6 py-12">
          {eyebrow}<h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
          {h.subheadline && <p className="mt-4 max-w-2xl text-lg text-white/80">{h.subheadline}</p>}
          <p className="mt-5 text-sm text-white/70">{meta}</p>{cta}
        </div>
      </header>
    );

  if (h.layout === "split")
    return (
      <header className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 md:grid-cols-2">
        <div>
          {eyebrow}<h1 className="mt-3 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">{title}</h1>
          {h.subheadline && <p className="mt-4 text-lg text-slate-600">{h.subheadline}</p>}
          <p className="mt-5 text-sm text-slate-500">{meta}</p>{cta}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {img && <img src={img} alt={h.imageAlt || ""} className="aspect-[4/3] w-full rounded-3xl object-cover" fetchPriority="high" />}
      </header>
    );

  const centered = h.layout !== "minimal" ? h.layout === "centered" : false;
  return (
    <header className={`mx-auto max-w-5xl px-6 pt-14 ${centered ? "text-center" : ""}`}>
      {eyebrow}<h1 className="mx-auto mt-3 max-w-3xl text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">{title}</h1>
      {h.subheadline && <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">{h.subheadline}</p>}
      <p className="mt-5 text-sm text-slate-500">{meta}</p>{cta}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {h.layout === "centered" && img && <img src={img} alt={h.imageAlt || ""} className="mt-10 aspect-[16/8] w-full rounded-3xl object-cover" fetchPriority="high" />}
    </header>
  );
}
