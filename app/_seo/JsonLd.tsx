/**
 * 構造化データ（JSON-LD）をページに埋め込む。
 * 見た目には出ないが、検索エンジンや AI が「これは店名」「これは住所」と読み取る手がかりになる。
 * items に渡したものを 1 つの @graph にまとめて出す
 */
export default function JsonLd({ items }: { items: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": items };
  return (
    <script
      type="application/ld+json"
      // "<" を置き換えるのは、文字列の中のタグでスクリプトが途中で閉じないようにするため
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
