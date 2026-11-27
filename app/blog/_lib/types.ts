export type Hero = {
  layout: "centered" | "split" | "overlay" | "minimal";
  eyebrow?: string; headline?: string; subheadline?: string; imageUrl?: string; imageAlt?: string;
  showCategory?: boolean; showAuthor?: boolean; showDate?: boolean; showReadingTime?: boolean;
  ctaLabel?: string; ctaUrl?: string;
};
export type Settings = {
  accent?: string; showToc?: boolean; showShare?: boolean; showAuthorBox?: boolean; authorBio?: string;
  contentWidth?: "narrow" | "normal" | "wide";
};
export type Block =
  | { id: string; type: "heading"; level: 2 | 3 | 4; text: string }
  | { id: string; type: "paragraph"; text: string }
  | { id: string; type: "image"; url: string; alt: string; caption?: string; width?: "normal" | "wide" | "full" }
  | { id: string; type: "list"; style: "bullet" | "number"; items: string[] }
  | { id: string; type: "quote"; text: string; cite?: string }
  | { id: string; type: "callout"; variant: "info" | "tip" | "warning" | "success"; title?: string; text: string }
  | { id: string; type: "cta"; title: string; text?: string; buttonLabel?: string; buttonUrl?: string; style?: "primary" | "dark" | "soft" }
  | { id: string; type: "faq"; items: { question: string; answer: string }[] }
  | { id: string; type: "video"; url: string; caption?: string }
  | { id: string; type: "code"; language?: string; code: string }
  | { id: string; type: "divider" };

export type Site = { name: string; websiteUrl: string; languages: string[] };
export type PublicSeo = {
  title: string; description: string; canonicalUrl: string; robots: string; keywords: string[];
  ogTitle: string; ogDescription: string; ogImageUrl: string | null; ogImageAlt: string | null;
  ogType: string; twitterCard: string; customJsonLd: string | null;
};
export type BlogSummary = {
  slug: string; url: string; title: string; excerpt: string | null; category: string | null; tags: string[];
  language: string | null; authorName: string | null; coverImageUrl: string | null; coverImageAlt: string | null;
  publishedAt: string; updatedAt: string; readingTimeMinutes: number;
};
export type Blog = BlogSummary & { content: { hero?: Hero; settings?: Settings; blocks?: Block[] }; seo: PublicSeo; site: Site };
export type BlogList = { site: Site; items: BlogSummary[]; page: number; size: number; total: number; totalPages: number };
export type SitemapEntry = { slug: string; url: string; lastModified: string; language: string | null };
export type Sitemap = { baseUrl: string; blogIndexUrl: string; entries: SitemapEntry[] };
