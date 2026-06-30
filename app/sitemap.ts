import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://kirandabbiril.com";
  return [
    { url: base, lastModified: new Date(), priority: 1 },
    { url: `${base}/projects/intellirisk`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/projects/crashclarity`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/projects/looking-glass-ii`, lastModified: new Date(), priority: 0.8 },
  ];
}
