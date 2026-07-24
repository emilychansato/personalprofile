import type { MetadataRoute } from "next";

// /worlds/[slug] and /moments are gated behind the archive's unlock code
// (see middleware.ts) — deliberately left out of the sitemap so search
// engines aren't pointed at URLs that just redirect them away.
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
  ];
}
