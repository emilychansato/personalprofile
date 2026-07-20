import type { MetadataRoute } from "next";
import { worlds, momentsPreview } from "@/data/worlds";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://emilychansato.com";
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...worlds.map((world) => ({
      url: `${siteUrl}/worlds/${world.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: world.status === "published" ? 0.9 : 0.3,
    })),
    {
      url: `${siteUrl}/moments`,
      lastModified,
      changeFrequency: "monthly",
      priority: momentsPreview.status === "published" ? 0.7 : 0.3,
    },
  ];
}
