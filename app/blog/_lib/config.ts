// The ONLY per-client configuration. Set these two env vars in every client project.
export const BLOG_API_URL = (process.env.BLOG_API_URL ?? process.env.NEXT_PUBLIC_BLOG_API_URL ?? "http://localhost:8080").replace(/\/$/, "");
export const TENANT_ID = process.env.NEXT_PUBLIC_BLOG_TENANT_ID ?? "";
/** How long (seconds) Next caches blog data before checking for edits made in the admin. */
export const REVALIDATE = Number(process.env.BLOG_REVALIDATE ?? 60);
