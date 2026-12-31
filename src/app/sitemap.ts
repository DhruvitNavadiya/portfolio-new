import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/PageShell";
import { POSTS } from "@/content/posts";
import { PROJECTS } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/work", "/blog", ...PROJECTS.map((p) => `/work/${p.id}`)].map((path) => ({ url: SITE_URL + path })),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
