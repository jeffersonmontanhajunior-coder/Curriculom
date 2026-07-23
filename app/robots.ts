import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/editor"],
      },
    ],
    sitemap: "https://www.curriculom.com.br/sitemap.xml",
  };
}
