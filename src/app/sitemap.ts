import type { MetadataRoute } from "next";

const baseUrl = "https://gouthusireesha.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const sections = [
    "",
    "#biography",
    "#journey",
    "#legacy",
    "#development",
    "#gallery",
    "#media",
    "#citizens",
    "#contact",
  ];

  return sections.map((section) => ({
    url: `${baseUrl}/${section}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: section === "" ? 1 : 0.8,
  }));
}
