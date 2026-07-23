import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";

const BASE_URL = "https://www.curriculom.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/sobre`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/privacidade`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/termos`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/contato`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const articleRoutes: MetadataRoute.Sitemap = articles.map((art) => ({
    url: `${BASE_URL}/blog/${art.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...articleRoutes];
}
