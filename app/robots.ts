import type { MetadataRoute } from "next";

const BASE_URL = "https://mostafa-ali-hasan.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/stats", "/api"],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
