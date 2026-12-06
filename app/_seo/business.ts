// お店の情報。構造化データ（JSON-LD）・robots・サイトマップがここを見る。
// 住所や営業時間が変わったら、ページの表示とここを一緒に直す（食い違うと AI が迷う）

export const SITE_URL = "https://anata-no-kanteishi.com";

// 構造化データの中で「同じもの」を指すための名札
export const SHOP_ID = `${SITE_URL}/#shop`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const MAP_URL = "https://www.google.com/maps?cid=1811997118710577813";
const LINE_URL = "https://lin.ee/S1UuIhV";

// 運営会社の名前は、2027年7月まで公表しない（事情があって出せない）。
// それまでは、トップページなど誰でも見られる所には、構造化データにも画面にも会社名を書かないこと。
// （出張査定LP と個人情報保護方針は LINE 広告から来た人だけが見るページなので、載せてよい）解禁後に Organization を足す

/**
 * SNS や LINE で共有されたときに出る画像（1200 x 630）。
 * ページで openGraph を書くと layout.tsx の openGraph は丸ごと置きかわるので、そのときもこれを入れる
 */
export const OG_IMAGE = { url: "/img/ogp.jpg", width: 1200, height: 630, alt: "あなたの鑑定士 関目店" };

/** 店舗 */
export const shopLd = {
  "@type": "Store",
  "@id": SHOP_ID,
  name: "あなたの鑑定士 関目店",
  alternateName: "あなたの鑑定士",
  description:
    "大阪市城東区・関目駅前の買取専門店。ブランドバッグ、時計、金・プラチナ・宝石、古銭・記念金貨、商品券・切手、トレーディングカード、着物、ブランド食器などを査定無料・手数料無料で買い取ります。大阪府全域への出張査定にも対応しています。",
  url: SITE_URL,
  image: `${SITE_URL}/img/ogp.jpg`,
  logo: `${SITE_URL}/icon.png`,
  telephone: "0120-921-464",
  address: {
    "@type": "PostalAddress",
    postalCode: "536-0007",
    addressRegion: "大阪府",
    addressLocality: "大阪市城東区",
    streetAddress: "成育5丁目9-11 HAKU関目駅前1F",
    addressCountry: "JP",
  },
  hasMap: MAP_URL,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  areaServed: { "@type": "AdministrativeArea", name: "大阪府" },
  paymentAccepted: "現金、銀行振込",
  sameAs: [MAP_URL, LINE_URL],
};

/** サイト全体 */
export const websiteLd = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "あなたの鑑定士",
  url: SITE_URL,
  inLanguage: "ja",
  publisher: { "@id": SHOP_ID },
};

/** 「質問と答え」の一覧を、よくある質問の構造化データにする。文節の区切り「|」は取り除く */
export function faqLd(faqs: { q: string; a: string }[]) {
  const plain = (s: string) => s.replaceAll("|", "");
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: plain(f.q),
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  };
}
