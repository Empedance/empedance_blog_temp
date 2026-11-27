import { BLOG_API_URL, REVALIDATE, TENANT_ID } from "./config";
import type { Blog, BlogList, Sitemap } from "./types";

type Envelope<T> = { status: boolean; data: T | null };

async function get<T>(path: string): Promise<T | null> {
  if (!TENANT_ID) {
    console.error("[blog] NEXT_PUBLIC_BLOG_TENANT_ID is not set");
    return null;
  }
  try {
    const res = await fetch(`${BLOG_API_URL}/api/public/v1/${TENANT_ID}${path}`, {
      next: { revalidate: REVALIDATE, tags: [`blog-${TENANT_ID}`] },
    });
    if (!res.ok) return null;
    const body = (await res.json()) as Envelope<T>;
    return body.status ? body.data : null;
  } catch (e) {
    console.error("[blog] fetch failed", e);
    return null;
  }
}

export const getBlogs = (page = 0, size = 12, category = "", language = "") =>
  get<BlogList>(`/blogs?page=${page}&size=${size}&category=${encodeURIComponent(category)}&language=${encodeURIComponent(language)}`);
export const getBlog = (slug: string) => get<Blog>(`/blogs/${encodeURIComponent(slug)}`);
export const getSlugs = async () => (await get<string[]>("/slugs")) ?? [];
export const getSitemap = () => get<Sitemap>("/sitemap");
