import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://cinci360.com/",
      lastModified: new Date("2026-12-03"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://cinci360.com/contact",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://cinci360.com/3d-laser-scanning-cincinnati",
      lastModified: new Date("2026-09-26"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://cinci360.com/scan-to-bim-revit-cad",
      lastModified: new Date("2026-09-26"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://cinci360.com/floor-plans",
      lastModified: new Date("2026-09-26"),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: "https://cinci360.com/due-diligence",
      lastModified: new Date("2026-09-26"),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: "https://cinci360.com/it-services",
      lastModified: new Date("2026-09-26"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://cinci360.com/answers",
      lastModified: new Date("2026-09-26"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://cinci360.com/podcast",
      lastModified: new Date("2026-10-05"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: "https://cinci360.com/podcast/your-building-is-lying-to-you",
      lastModified: new Date("2026-10-05"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "https://cinci360.com/projects/estee-lauder-plant",
      lastModified: new Date("2026-09-26"),
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];
}
