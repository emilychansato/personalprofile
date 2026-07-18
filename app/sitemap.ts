import type { MetadataRoute } from "next";
import { worlds } from "@/data/worlds";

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
    // /moments isn't built yet (Phase 2) — only list routes that actually exist.
    ...worlds.map((world) => ({
      url: `${siteUrl}/worlds/${world.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: world.status === "published" ? 0.9 : 0.3,
    })),
  ];
}
