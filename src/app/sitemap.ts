import { MetadataRoute } from "next";

import { SITE_URL } from "@/config/site";

export default function Sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date("2026-06-14"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
