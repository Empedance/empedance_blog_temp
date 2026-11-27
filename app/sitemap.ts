import type { MetadataRoute } from "next";
import { getSitemap } from "./blog/_lib/api";

// EXAMPLE: add the client's own static routes, then spread the blog entries from the central API.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blog = await getSitemap();
  const base = blog?.baseUrl ?? "https://example.com";
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    // ...the client's other pages...
    ...(blog ? [{ url: blog.blogIndexUrl, changeFrequency: "daily" as const, priority: 0.7 }] : []),
    ...(blog?.entries ?? []).map((e) => ({ url: e.url, lastModified: e.lastModified, changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
