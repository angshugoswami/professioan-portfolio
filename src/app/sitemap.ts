import type { MetadataRoute } from "next";

import { contentUpdatedAt, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: contentUpdatedAt,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
