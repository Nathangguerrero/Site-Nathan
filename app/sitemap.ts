import type { MetadataRoute } from "next";
import { projetos } from "@/lib/projetos";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nathangguerrero.com.br";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    ...projetos.map((p) => ({ url: `${base}/projetos/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${base}/privacidade`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
