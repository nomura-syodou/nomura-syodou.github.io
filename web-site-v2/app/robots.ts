import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// すべてのクローラー（検索エンジン・AI検索を含む）に公開。
// 特定のAIだけ拒否したい場合は rules に userAgent ごとの disallow を追加する。
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
