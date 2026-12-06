import type { MetadataRoute } from "next";
import { SITE_URL } from "./_seo/business";

// 検索エンジンと AI のクローラーに「全部読んでよい」と伝え、サイトマップの場所を教える。
// 確認用ページ（/renewal など）はページ側の noindex で止めている。
// ここで Disallow にすると noindex 自体が読まれなくなるので、あえて書かない
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
