import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// output: "export" ではビルド時に静的ファイルとして書き出す必要がある
export const dynamic = "force-static";

const PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/teacher/", priority: 0.8 },
  { path: "/reason/", priority: 0.8 },
  { path: "/guidance/", priority: 0.9 },
  { path: "/lecture/", priority: 0.9 },
  { path: "/tsukaguchi/", priority: 0.9 },
  { path: "/nishikita/", priority: 0.9 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    priority,
  }));
}
