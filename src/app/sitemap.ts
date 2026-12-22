import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://daltorunningrabbit.com";
  const lastModified = new Date("2026-12-22");

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
      images: [
        `${baseUrl}/images/title.webp`,
        `${baseUrl}/images/간판1.webp`,
        `${baseUrl}/images/입구.webp`,
        `${baseUrl}/images/계단1.webp`,
        `${baseUrl}/images/카운터.webp`,
        `${baseUrl}/images/룸1.webp`,
        `${baseUrl}/images/룸4.webp`,
      ],
    },
    {
      url: `${baseUrl}/price/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/system/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/rooms/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [
        `${baseUrl}/images/룸1.webp`,
        `${baseUrl}/images/룸3.webp`,
        `${baseUrl}/images/룸4.webp`,
        `${baseUrl}/images/룸5.webp`,
        `${baseUrl}/images/룸6.webp`,
        `${baseUrl}/images/룸7.webp`,
      ],
    },
    {
      url: `${baseUrl}/guide/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/directions/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${baseUrl}/images/간판1.webp`,
        `${baseUrl}/images/입구.webp`,
      ],
    },
    {
      url: `${baseUrl}/faq/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
