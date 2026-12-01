import { MetadataRoute } from "next";

export default function Sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://hofmannandreas.com/",
      lastModified: new Date("2026-06-14"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://hofmannandreas.com/privacy",
      lastModified: new Date("2026-12-01"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
