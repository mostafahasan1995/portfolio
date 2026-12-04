import type { MetadataRoute } from "next";

const BASE_URL = "https://mostafa-ali-hasan.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/games`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
