import type { MetadataRoute } from "next";
import { SITE_URL } from "./_seo/business";

// 検索に載せたいページだけを並べる。noindex のページ（出張査定LP・個人情報保護方針・確認用ページ）は入れない。
// ページを公開したら、ここに 1 行足す
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
