import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import "./shucchou.css";
import { phrased } from "@/app/_text/phrase";
import JsonLd from "@/app/_seo/JsonLd";
import { OG_IMAGE, SHOP_ID, SITE_URL, shopLd } from "@/app/_seo/business";

// 出張査定というサービスの構造化データ。提供するのは関目店、対応エリアは大阪府
const serviceLd = {
  "@type": "Service",
  "@id": `${SITE_URL}/lp/shucchou-kaitori#service`,
  name: "出張査定・出張買取",
  serviceType: "出張買取",
  description:
    "大阪府全域のご自宅へ鑑定士が伺い、着物や昔のゲーム機、メッキのアクセサリーなど片付けで出てきたお品物から、金・貴金属、ブランド品、時計、古銭までまとめて査定します。出張費・査定料は無料で、金額に納得した場合のみ買い取ります。",
  url: `${SITE_URL}/lp/shucchou-kaitori`,
  provider: { "@id": SHOP_ID },
  areaServed: { "@type": "AdministrativeArea", name: "大阪府" },
  offers: { "@type": "Offer", price: 0, priceCurrency: "JPY", description: "出張費・査定料 無料" },
};

const TITLE = "片付けで出てきた物をまとめて出張査定｜あなたの鑑定士 関目店";
const DESCRIPTION =
  "大阪府全域へ出張買取。着物・昔のゲーム機・メッキのアクセサリーから、金・ブランド品まで、ご自宅でまとめて査定します。査定無料・しつこい営業なし。";

// 確認用のページなので、公開するまでは検索エンジンに載せない
// iPhone の画面の角丸やホームバーの下まで描き、下の固定ボタンは安全な範囲に収める
export const viewport: Viewport = {
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // 正式な URL はこのページ自身（書かないとトップページ扱いになる）
  alternates: { canonical: "/lp/shucchou-kaitori" },
  robots: { index: false, follow: false },
  // LINE などで共有されたときの見出し。書かないとトップページの見出しと URL が出る
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/lp/shucchou-kaitori",
    siteName: "あなたの鑑定士",
    locale: "ja_JP",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const TEL = "0120-921-464";
const TEL_HREF = "tel:0120921464";
const MAP_URL = "https://www.google.com/maps?cid=1811997118710577813";
// LINE 公式アカウントの友だち追加
const LINE_HREF = "https://lin.ee/S1UuIhV";

// PC で左に出す目次
const NAV = [
  { href: "#guarantee", label: "最低買取価格の保証" },
  { href: "#case", label: "片付けで、お金がもらえる" },
  { href: "#rooms", label: "眠っているお品物" },
  { href: "#flow", label: "出張査定の流れ" },
  { href: "#honest", label: "正直価格について" },
  { href: "#items", label: "査定できるお品物" },
  { href: "#reasons", label: "選ばれる理由" },
  { href: "#voices", label: "お客様の声" },
  { href: "#area", label: "対応エリア" },
];

const WORRIES = [
  { icon: "worry-1", text: "店まで持っていくのが大変" },
  { icon: "worry-2", text: "量が多くて運べない" },
  { icon: "worry-3", text: "実家の片付けでまとめて見てほしい" },
  { icon: "worry-4", text: "売れるかわからないものが多い" },
  { icon: "concern-bubble", text: "無理に売らされそうで不安" },
  { icon: "estimate-search", text: "まずは金額だけ知りたい" },
];

const STEPS = [
  { icon: "step-1", title: "電話または|LINEでご相談", text: "ご都合のよい日時を伺います。" },
  { icon: "step-2", title: "ご自宅へ訪問して|その場で査定", text: "一点ずつ、目の前で拝見します。" },
  { icon: "step-3", title: "金額に納得した|場合のみお買取り", text: "お断りでも費用は0円です。" },
];

// どの家にもありそうな物と、最低買取価格の保証。img が無い物は写真の代わりにアイコンを出す
// unit は価格のあとの単位（メッキは 1g あたり）
// appeals は写真の横に出す吹き出し（| で改行、[ ] で囲んだ字は大きく）。note は ※ の注記（| で行を分ける）
const GUARANTEES: {
  name: string;
  img?: string;
  icon?: string;
  price: string;
  unit?: string;
  fixed?: boolean;
  /** 度数などで金額が分かれる物。あるときは price の代わりにこちらを並べる */
  tiers?: { label: string; price: string }[];
  appeals?: string[];
  /** 吹き出しを写真の上ではなく、写真の下の空いた所に並べる */
  appealsBelow?: boolean;
  note?: string;
}[] = [
  { name: "古いデジカメ", img: "digicam", price: "500" },
  { name: "メッキアクセサリー", img: "mekki", price: "5", unit: "円/g", appeals: ["何グラム|でも|OK!"], note: "制限なし。何グラムでも買います。" },
  { name: "ジッポ", img: "zippo", price: "500" },
  { name: "ダンヒルライター", img: "dunhill", price: "2,000" },
  { name: "セイコー・シチズン|自動巻き・手巻き", img: "watch-seiko", price: "800", appeals: ["なんでも|OK!"] },
  { name: "パールネックレス", img: "pearl", price: "2,000" },
  { name: "淡水パール", img: "pearl-fresh", price: "500" },
  { name: "壊れたスマホ", img: "smartphone", price: "300", appeals: ["画面割れ|でも|OK!"] },
  { name: "旧100円銀貨", img: "ginka100", price: "450" },
  { name: "旧1000円銀貨", img: "ginka1000", price: "3,200" },
  {
    name: "テレカ",
    img: "teleca50",
    price: "350",
    fixed: true,
    tiers: [
      { label: "50度数", price: "350" },
      { label: "100・105度数", price: "750" },
    ],
    note: "未使用に限ります。",
  },
  {
    name: "シャネル|使いかけコスメ・香水",
    img: "cosme",
    price: "500",
    appeals: ["つかいかけ|でも|OK!", "[量]が|減っていても|OK!"],
    appealsBelow: true,
    note: "小瓶は対象外です。|香水の残量3割以下は対象外となります。",
  },
  { name: "ガラケー", img: "garakei", price: "200" },
  { name: "珊瑚・べっ甲・琥珀アクセサリー", img: "coral", price: "1,000" },
  { name: "木箱入り陶器", img: "kibako-touki", price: "300" },
  { name: "ノーブランドバッグ", img: "bag-nobrand", price: "50" },
];

// 田中さんの例。保証額だけで計算している（GUARANTEES の金額 × 数）
const CASE_ITEMS = [
  { name: "使っていないデジカメ", qty: "3台", yen: 1500 },
  { name: "ジッポ", qty: "2個", yen: 1000 },
  { name: "メッキのアクセサリー", qty: "120g", yen: 600 },
  { name: "テレカ（未使用）", qty: "10枚", yen: 3500 },
  { name: "ガラケー", qty: "2台", yen: 400 },
  { name: "壊れたスマホ", qty: "1台", yen: 300 },
  { name: "使いかけの香水・コスメ", qty: "4点", yen: 2000 },
  { name: "ノーブランドバッグ", qty: "5個", yen: 250 },
];
const CASE_TOTAL = CASE_ITEMS.reduce((sum, item) => sum + item.yen, 0);
const CLEANING_COST = 25000;

// 片付けで出てきやすい場所ごとに、眠っていそうな物を見せる
// 黄色い丸の吹き出し（| で改行、[ ] で囲んだ字は大きく）
function bubbles(appeals?: string[]) {
  return appeals?.map((text, i) => (
    <span key={text} className={`sc-coupon__bubble sc-coupon__bubble--${i + 1}`}>
      {text.split("|").map((line) => (
        <span key={line}>{line.split(/\[(.+?)\]/).map((part, j) => (j % 2 ? <b key={j}>{part}</b> : part))}</span>
      ))}
    </span>
  ));
}

// 保証コーナーの下に並べる「買取歓迎」の品（金額の保証はない物）
const WELCOME_ITEMS = [
  { place: "タンスの中", name: "着物・帯", img: "kimono" },
  { place: "押し入れの奥", name: "昔のゲーム機", img: "retro-game" },
  { place: "押し入れの奥", name: "スポーツ用品", img: "sports" },
  { place: "棚・物置", name: "木箱入りの品", img: "kibako" },
  { place: "棚・物置", name: "食器", img: "tableware" },
  { place: "棚・物置", name: "電動工具", img: "kougu" },
];

const ROOMS = [
  { place: "タンスの中", img: "kimono", things: "着物・帯、|ブランドの洋服" },
  { place: "押し入れの奥", img: "retro-game", things: "昔のゲーム機、|カメラ、テレカ" },
  { place: "引き出し・宝石箱", img: "mekki", things: "メッキや|古いアクセサリー" },
  { place: "棚・物置", img: "kibako", things: "木箱入りの品、|食器、電動工具" },
];

// 写真つきで見せる品目。写真は public/img/shucchou/items/ に正方形で置いてある
// 片付けで出てくる物を先に、金・ブランド品をあとに分けて見せる
const HOME_ITEMS = [
  { img: "kimono", label: "着物" },
  { img: "retro-game", label: "昔のゲーム機" },
  { img: "mekki", label: "メッキ・アクセ" },
  { img: "kibako", label: "木箱入りの品" },
  { img: "camera", label: "カメラ" },
  { img: "kotto", label: "骨董品" },
  { img: "tableware", label: "ブランド食器" },
  { img: "gakki", label: "楽器" },
  { img: "kougu", label: "電動工具" },
  { img: "teleca", label: "テレカ" },
  { img: "toreca", label: "トレカ" },
  { img: "cosme", label: "香水・化粧品" },
];

const VALUE_ITEMS = [
  { img: "gold", label: "金・プラチナ" },
  { img: "coin", label: "記念金貨" },
  { img: "kosen", label: "古銭・旧銀貨" },
  { img: "jewelry", label: "宝石・ジュエリー" },
  { img: "watch", label: "時計" },
  { img: "bag-center", label: "ブランドバッグ" },
  { img: "broken", label: "壊れた貴金属" },
  { img: "megane", label: "金縁メガネ" },
  { img: "ticket", label: "商品券・金券" },
];

const MORE_ITEMS = [
  "ゲームソフト",
  "ブランド衣類",
  "ブランド靴",
  "掛け軸",
  "勲章・メダル",
  "家電",
  "スポーツ用品",
];

const REASONS = [
  { icon: "reason-1", title: "ご自宅まで伺うので、持ち運び不要" },
  { icon: "reason-2", title: "査定だけでもOK。売却の強要はしません" },
  { icon: "reason-3", title: "一点ずつ丁寧に査定し、価格の理由もご説明" },
  { icon: "reason-4", title: "実家整理や大量査定にも対応" },
  { icon: "reason-5", title: "関目に実店舗。大阪全域の相談先として安心" },
];

// person はご相談者のイラスト（/img/shucchou/icons/person-N.png）
const SCENES = [
  // 「|」は行を変えたい位置。入りきらないときはそこで改行する
  { person: 1, text: "母のアクセサリーがたくさんあり、|メッキか本物かも分からない" },
  { person: 2, text: "実家の片付けで出てきた|着物や昔のゲーム機を|まとめて見てほしい" },
  { person: 3, text: "足が悪く、|店舗まで行くのが大変" },
  { person: 4, text: "まずは売れるものか知りたい" },
];

const PROMISES = [
  "出張費・査定は無料です",
  "ご納得いただけない場合はお売りいただかなくて大丈夫です",
  "しつこい営業はいたしません",
  "査定内容は丁寧にご説明します",
  "ご相談内容や個人情報は厳重に管理します",
];

// Google の口コミ（一部抜粋）。==〜== はマーカー、"（中略）" は省略した印
const VOICES = [
  {
    name: "S",
    stars: 5,
    tone: "a",
    lines: [
      "初めて伺いました。",
      "オーナーの方が対応してくださり、",
      "指輪二本を売却させていただきました。",
      "他店とは専門知識が違い==納得いく売却価格==でした。",
      "（中略）",
      "プロの鑑定士さんに出会えた事に感謝致します。",
      "==凄く安心できるお店==です。",
    ],
    note: "",
  },
  {
    name: "M",
    stars: 4,
    tone: "b",
    lines: [
      "スタッフの方の対応が==とても親切==で、",
      "査定の内容もきちんと説明してくださいました。",
      "（中略）",
      "全く急かされることなく、",
      "==自分のペースで考えさせてもらえた==のが助かりました。",
      "商品券については",
      // 先頭の「^」は、文字を少し縮めてでも1行に収める行
      "^==広告どおり100%で買い取ってもらえた==※上に、",
      "^切手の方も思っていたより高い金額を",
      "提示していただけて、",
      "結果的にこちらでお願いしてよかったと感じています。",
    ],
    note: "※ 商品券の100%買取は、過去に行ったイベントです。定期的に行っていますが、時期によっては実施していない場合があります。",
  },
];

// 対応エリアは市区町村の名前まで書く（「など」で止めると、自分の町が入っているか分からないため）
const AREAS = [
  {
    name: "大阪市内",
    towns:
      "全24区（北区・都島区・福島区・此花区・中央区・西区・港区・大正区・天王寺区・浪速区・西淀川区・淀川区・東淀川区・東成区・生野区・旭区・城東区・鶴見区・阿倍野区・住之江区・住吉区・東住吉区・平野区・西成区）",
  },
  { name: "北摂", towns: "豊中市・池田市・吹田市・高槻市・茨木市・箕面市・摂津市・島本町・豊能町・能勢町" },
  { name: "北河内", towns: "守口市・枚方市・寝屋川市・大東市・門真市・四條畷市・交野市" },
  {
    name: "中河内・南河内",
    towns:
      "東大阪市・八尾市・柏原市・富田林市・河内長野市・松原市・羽曳野市・藤井寺市・大阪狭山市・太子町・河南町・千早赤阪村",
  },
  {
    name: "堺・泉州",
    towns: "堺市・岸和田市・泉大津市・貝塚市・泉佐野市・和泉市・高石市・泉南市・阪南市・忠岡町・熊取町・田尻町・岬町",
  },
];

const SHOP_ROWS = [
  { label: "店舗名", value: ["あなたの鑑定士 関目店"] },
  { label: "運営会社", value: ["株式会社シラサギ"] },
  { label: "所在地", value: ["〒536-0007", "大阪市城東区成育5丁目9-11", "HAKU関目駅前1F"] },
  { label: "営業時間", value: ["10:00〜19:00"] },
  { label: "定休日", value: ["水曜日"] },
  { label: "古物商許可", value: ["兵庫県公安委員会", "第631612200032号"] },
];

// 申込みフォームは置かず、電話と LINE の 2 つに絞る
function Cta({ compact = false }: { compact?: boolean }) {
  return phrased(
    <div className={`sc-cta${compact ? " sc-cta--compact" : ""}`}>
      <a href={TEL_HREF} className="sc-btn sc-btn--main">
        <span className="sc-btn__badge">
          <i className="ri-phone-fill" aria-hidden />
        </span>
        <span className="sc-btn__label">
          <small>通話無料｜10:00〜19:00（水曜定休）</small>
          電話で出張査定を申し込む
        </span>
      </a>
      <a href={LINE_HREF} target="_blank" rel="noopener noreferrer" className="sc-btn sc-btn--line">
        <span className="sc-btn__badge">
          <i className="ri-line-fill" aria-hidden />
        </span>
        <span className="sc-btn__label">
          <small>24時間受付｜写真も送れます</small>
          LINEで出張査定を相談する
        </span>
      </a>
    </div>
  );
}

// 「|」で区切ったまとまりを、その中では折り返さない単位にする（入りきらない場合だけ中で折れる）
function chunks(text: string) {
  return text.split("|").map((part, i) => (
    <span key={i} className="sc-chunk">
      {part}
    </span>
  ));
}

function ItemGrid({ items }: { items: { img: string; label: string }[] }) {
  return (
    <ul className="sc-items">
      {items.map((item) => (
        <li key={item.label}>
          <div>
            <Image src={`/img/shucchou/items/${item.img}.webp`} alt="" width={360} height={360} sizes="120px" />
          </div>
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

function marked(line: string) {
  return line.split("==").map((part, i) => {
    if (i % 2) return <mark key={i}>{part}</mark>;
    // 「※」は注記への目印として小さく上付きにする
    const [head, tail] = part.split("※");
    if (tail === undefined) return part;
    return (
      <span key={i}>
        {head}
        <sup>※</sup>
        {tail}
      </span>
    );
  });
}

function Heading({ en, children }: { en: string; children: ReactNode }) {
  return phrased(
    <header className="sc-heading">
      <p className="sc-heading__en">{en}</p>
      <h2>{children}</h2>
    </header>
  );
}

export default function ShucchouPage() {
  return phrased(
    <div className="sc">
      <JsonLd items={[shopLd, serviceLd]} />
      <header className="sc-top">
        <Image src="/img/logo-red.svg" alt="あなたの鑑定士" width={140} height={28} preload />
        <span className="sc-top__shop">関目店</span>
        <a href={TEL_HREF} className="sc-top__tel" aria-label={`電話をかける ${TEL}`}>
          <i className="ri-phone-fill" aria-hidden />
          <span>
            <small>通話無料</small>
            {TEL}
          </span>
        </a>
      </header>

      <main>
        {/* ───── 1.2 最低買取価格の保証 ───── */}
        <section className="sc-section sc-guarantee" id="guarantee">
          <header className="sc-heading sc-guarantee__heading">
            <div className="sc-guarantee__staff">
              <Image src="/img/shucchou/staff-top.png" alt="笑顔で案内する女性" width={620} height={577} preload sizes="160px" />
            </div>
            <div className="sc-guarantee__title">
              <p className="sc-heading__en">Guarantee</p>
              <h2>
                こんなお品物、
                <br />
                <em>眠っていませんか？</em>
              </h2>
            </div>
          </header>
          <p className="sc-guarantee__badge">
            <b>全部</b>この金額<b>以上</b>で<b>買取保証！</b>
          </p>
          <ul className="sc-coupons">
            {GUARANTEES.map((item) => (
              <li key={item.name} className={`sc-coupon${item.img ? ` sc-coupon--${item.img}` : ""}`}>
                <p className="sc-coupon__head">
                  <span className="sc-coupon__label">買取保証</span>
                  <span className="sc-coupon__name">{chunks(item.name)}</span>
                </p>
                <div className="sc-coupon__photo">
                  {item.img ? (
                    <Image src={`/img/shucchou/items/${item.img}.webp`} alt="" width={360} height={360} sizes="140px" />
                  ) : (
                    <i className={item.icon} aria-hidden />
                  )}
                  <span className="sc-coupon__cash">
                    現金
                    <br />
                    買取
                  </span>
                  {!item.appealsBelow && bubbles(item.appeals)}
                </div>
                <div className="sc-coupon__offer">
                  {item.appealsBelow && <div className="sc-coupon__appeals">{bubbles(item.appeals)}</div>}
                  {item.tiers ? (
                    <dl className="sc-coupon__tiers">
                      {item.tiers.map((tier) => (
                        <div key={tier.label}>
                          <dt>{tier.label}</dt>
                          <dd className="sc-coupon__num">
                            {tier.price}
                            <small>円</small>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p className="sc-coupon__price">
                      {!item.fixed && <span className="sc-coupon__min">最低</span>}
                      <span className={`sc-coupon__num${item.price.length > 3 ? " sc-coupon__num--long" : ""}`}>
                        {item.price}
                        <small>{item.unit ?? "円"}</small>
                      </span>
                    </p>
                  )}
                  <p className="sc-coupon__buy">で買い取ります</p>
                </div>
                {item.note ? (
                  <ul className="sc-coupon__notes">
                    {item.note.split("|").map((line) => (
                      <li key={line}>※{line}</li>
                    ))}
                  </ul>
                ) : (
                  <span aria-hidden />
                )}
              </li>
            ))}
          </ul>

          <div className="sc-welcome">
            <p className="sc-welcome__band">
              こんなお品物も<b>買取歓迎！</b>
            </p>
            <ul className="sc-welcome__list">
              {WELCOME_ITEMS.map((item) => (
                <li key={item.name}>
                  <span className="sc-welcome__place">{item.place}</span>
                  <div className="sc-welcome__photo">
                    <Image src={`/img/shucchou/items/${item.img}.webp`} alt="" width={360} height={360} sizes="110px" />
                  </div>
                  <p className="sc-welcome__name">{item.name}</p>
                </li>
              ))}
            </ul>
            <div className="sc-coupon sc-coupon--wide">
              <div className="sc-coupon__photo">
                <Image src="/img/shucchou/items/audio.webp" alt="" width={360} height={360} sizes="140px" />
              </div>
              <div>
                <p className="sc-coupon__wide-name">{chunks("ゲーム機・ウォークマン・|オーディオ機器なども")}</p>
                <p className="sc-coupon__welcome">買取歓迎！</p>
              </div>
            </div>
          </div>

          <div className="sc-record">
            <p className="sc-record__lead">{chunks("中には、|こんな金額になる物も！")}</p>
            <div className="sc-record__card">
              <span className="sc-record__ribbon">買取実績</span>
              <div className="sc-record__photo">
                <Image
                  src="/img/shucchou/items/walkman-rh1.webp"
                  alt="SONY Hi-MD ウォークマン MZ-RH1 S"
                  width={360}
                  height={360}
                  sizes="150px"
                />
              </div>
              <div className="sc-record__body">
                <p className="sc-record__maker">SONY</p>
                <p className="sc-record__name">{chunks("Hi-MD ウォークマン|MZ-RH1 S")}</p>
                <p className="sc-record__price">
                  <span className="sc-record__label">買取金額</span>
                  <span className="sc-coupon__num">
                    50,000<small>円</small>
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ───── 1.3 田中さんの例 ───── */}
        <section className="sc-section sc-section--tint sc-case" id="case">
          <header className="sc-heading">
            <p className="sc-heading__en">Case</p>
            <h2>
              片付けるだけで、
              <br />
              <em>お金がもらえる！</em>
            </h2>
          </header>
          <div className="sc-case__card">
            <p className="sc-case__who">
              <span className="sc-case__face">
                <Image src="/img/shucchou/icons/person-2.png" alt="" width={256} height={256} sizes="64px" />
              </span>
              <span className="sc-case__name">田中さんの場合</span>
            </p>
            <div className="sc-case__compare">
              <div className="sc-case__cost">
                <span className="sc-case__tag">ワンルームの例</span>
                <p>{chunks("お掃除を|業者に頼むと")}</p>
                <b>
                  {CLEANING_COST.toLocaleString()}
                  <small>円以上</small>
                </b>
                <span>の出費…</span>
              </div>
              <i className="sc-case__arrow" aria-hidden />
              <div className="sc-case__gain">
                <p>{chunks("あなたの鑑定士の|出張買取なら")}</p>
                <b>
                  {CASE_TOTAL.toLocaleString()}
                  <small>円</small>
                </b>
                <span>もらえる！</span>
                <Image className="sc-case__coins" src="/img/shucchou/coin-stack.svg" alt="" width={100} height={72} />
              </div>
            </div>
            <p className="sc-case__lead">
              <span>
                {chunks("使っていないものが、|")}
                <em>こんな金額に。</em>
              </span>
            </p>
            <dl className="sc-case__list">
              {CASE_ITEMS.map((item) => (
                <div key={item.name}>
                  <dt>
                    {item.name}
                    <small>{item.qty}</small>
                  </dt>
                  <dd>{item.yen.toLocaleString()}円</dd>
                </div>
              ))}
            </dl>
            <dl className="sc-case__total">
              <dt>買取金額 合計</dt>
              <dd>
                {CASE_TOTAL.toLocaleString()}
                <small>円</small>
              </dd>
            </dl>
            <p className="sc-case__note">※上の保証額だけで計算した一例です。</p>
          </div>
          <p className="sc-case__refresh">
            {chunks("リサイクル・断捨離で、")}
            <b>{chunks("家もお財布も心も|リフレッシュ！")}</b>
          </p>
          <Cta compact />
        </section>

        {/* ───── 1. ファーストビュー ───── */}
        <section className="sc-hero">
          <p className="sc-hero__eyebrow">
            <i className="ri-map-pin-2-fill" aria-hidden />
            大阪府全域対応の出張買取
          </p>
          <h1 className="sc-hero__title">
            片付けで出てきた物、
            <br />
            まとめて<em>出張査定</em>します。
          </h1>
          <p className="sc-hero__sub">
            {chunks("着物・昔のゲーム機・メッキ製品から、|金・ブランド品まで。")}
            <strong>持ち込み不要、ご自宅で査定できます。</strong>
          </p>

          <div className="sc-hero__visual">
            <p className="sc-hero__visit">
              <span>
                鑑定士が
                <br />
                <b>ご自宅へ</b>
                <br />
                伺います
              </span>
            </p>
            <div className="sc-hero__circles" aria-hidden>
              <div className="sc-hero__coins">
                <Image src="/img/shucchou/items/kimono.webp" alt="" width={360} height={360} sizes="120px" />
              </div>
              <div className="sc-hero__item sc-hero__item--watch">
                <Image src="/img/shucchou/items/retro-game.webp" alt="" width={360} height={360} sizes="80px" />
              </div>
              <div className="sc-hero__item sc-hero__item--bag">
                <Image src="/img/shucchou/items/mekki.webp" alt="" width={360} height={360} sizes="80px" />
              </div>
            </div>
          </div>

          <ul className="sc-hero__badges">
            <li>
              <i className="ri-checkbox-circle-fill" aria-hidden />
              査定無料
            </li>
            <li>
              <i className="ri-checkbox-circle-fill" aria-hidden />
              しつこい営業なし
            </li>
            <li className="is-wide">
              <i className="ri-checkbox-circle-fill" aria-hidden />
              売るかどうかは査定後に決めてOK
            </li>
          </ul>

          <Cta />
        </section>

        {/* ───── 1.5 片付けで出てくる物 ───── */}
        <section className="sc-section sc-rooms" id="rooms">
          <header className="sc-heading">
            <p className="sc-heading__en">At home</p>
            <h2>
              お家のどこかに、
              <br />
              <em>眠っていませんか？</em>
            </h2>
          </header>
          <ul className="sc-rooms__list">
            {ROOMS.map((room) => (
              <li key={room.place}>
                <p className="sc-rooms__place">{room.place}</p>
                <div className="sc-rooms__photo">
                  <Image src={`/img/shucchou/items/${room.img}.webp`} alt="" width={360} height={360} sizes="160px" />
                </div>
                <p className="sc-rooms__things">{chunks(room.things)}</p>
              </li>
            ))}
          </ul>
          <p className="sc-rooms__lead">
            {chunks("メッキか本物か、|値段がつくかどうか、|分からなくても大丈夫。")}
            <b>{chunks("鑑定士が|一点ずつ見分けます。")}</b>
          </p>
        </section>

        {/* ───── 2. 共感 ───── */}
        <section className="sc-section sc-section--tint" id="worries">
          <Heading en="Worries">こんなお悩みありませんか？</Heading>
          <ul className="sc-worries">
            {WORRIES.map((worry) => (
              <li key={worry.text}>
                <Image src={`/img/shucchou/icons/${worry.icon}.svg`} alt="" width={100} height={100} />
                <span>{worry.text}</span>
              </li>
            ))}
          </ul>
          <div className="sc-arrow" aria-hidden />
        </section>

        {/* ───── 3. 解決提案 ───── */}
        <section className="sc-section sc-solve" id="flow">
          <header className="sc-heading">
            <p className="sc-heading__en">Solution</p>
            <h2>
              そのお悩み、
              <br />
              <em>「出張査定」</em>で解決できます。
            </h2>
          </header>
          <ol className="sc-steps">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <span className="sc-steps__no">
                  <small>STEP</small>
                  {i + 1}
                </span>
                <div>
                  <h3>{chunks(step.title)}</h3>
                  <p>{step.text}</p>
                </div>
                <Image src={`/img/shucchou/icons/${step.icon}.svg`} alt="" width={100} height={100} />
              </li>
            ))}
          </ol>
          <div className="sc-relief">
            <Image src="/img/reason01.jpg" alt="" width={1024} height={1024} sizes="110px" />
            <ul>
              <li>査定だけでも大丈夫です。</li>
              <li>ご相談だけでも歓迎です。</li>
              <li>ご自宅でゆっくりご判断いただけます。</li>
            </ul>
          </div>
          <Cta compact />
        </section>

        {/* ───── 4. 正直価格 ───── */}
        <section className="sc-section sc-honest" id="honest">
          <header className="sc-heading sc-heading--light">
            <p className="sc-heading__en">Honest price</p>
            <h2>
              広告の金額ではなく、
              <br />
              <em>実際の買取価格</em>で
              <br />
              比べてください。
            </h2>
          </header>
          <p className="sc-honest__lead">
            毎週のように入る買取チラシ。
            <br />
            {chunks("同じような品物なのに、|金額がバラバラで迷いませんか？")}
          </p>
          <p className="sc-honest__alert">
            実際に持っていくと、
            <br />
            広告より<em>数十万円も</em>
            <strong>低い</strong>
            <em>金額</em>を
            <br />
            伝えられた方も、いらっしゃるそうです…
          </p>
          <div className="sc-honest__bridge">
            <Image src="/img/shucchou/staff-woman.png" alt="" width={620} height={579} sizes="120px" />
            <p>
              <span>あなたの鑑定士</span>なら！
            </p>
          </div>

          <div className="sc-proof">
            <p className="sc-proof__item">買取実例：御在位10万円金貨（昭和）1枚</p>

            <figure className="sc-proof__card">
              <figcaption>
                <span>新聞折込チラシ</span>
                掲載価格
              </figcaption>
              <div className="sc-proof__slip">
                <Image
                  src="/img/shucchou/flyer-wide.jpg"
                  alt="あなたの鑑定士の新聞折込チラシ。貴金属の欄に、御在位10万円金貨 41万円と掲載"
                  width={1000}
                  height={1182}
                  sizes="(min-width: 1100px) 430px, 92vw"
                />
              </div>
              <p className="sc-proof__price sc-proof__price--center">
                41<small>万円</small>
              </p>
            </figure>

            <p className="sc-proof__equal">
              <span>＝</span>
              一致
            </p>

            <figure className="sc-proof__card">
              <figcaption>
                <span>実際の買取伝票</span>
                売却金額
              </figcaption>
              <div className="sc-proof__slip">
                <Image
                  src="/img/shucchou/slip-full.jpg"
                  alt="実際の買取伝票。商品名 拾万円金貨 昭和 コイン、数量1、売却金額410000、合計金額 ¥410000。お客様のご住所・お名前の欄はモザイクで伏せています"
                  width={1000}
                  height={1174}
                  sizes="(min-width: 1100px) 430px, 92vw"
                />
              </div>
              <p className="sc-proof__price sc-proof__price--center">
                410,000<small>円</small>
              </p>
            </figure>

            <div className="sc-proof__stamp">
              <p>広告掲載価格と実際の買取価格が一致</p>
              <strong>これが正直価格です</strong>
            </div>
          </div>

          <div className="sc-honest__text">
            <p>
              あなたの鑑定士は、目を引くためだけの大げさな価格表示ではなく、実際の買取を想定した<b>「正直価格」</b>を大切にしています。
            </p>
            <p>相場は日々変動するため、広告価格と当日の査定額が変わることもあります。だからこそ、私たちは査定の根拠を丁寧にご説明します。</p>
          </div>
          <p className="sc-honest__note">※伝票の個人情報は伏せています。買取価格は相場やお品物の状態によって変動します。</p>
        </section>

        {/* ───── 5. 査定できるお品物 ───── */}
        <section className="sc-section" id="items">
          <header className="sc-heading">
            <p className="sc-heading__en">Items</p>
            <h2>
              <em>なんでも</em>ご相談ください。
              <br />
              幅広く出張査定しています
            </h2>
          </header>
          <p className="sc-items__lead">
            {chunks("片付けで出てきた物から、|金・ブランド品まで。")}
            <b>お家にあるもの、まとめて拝見します。</b>
          </p>
          <h3 className="sc-items__group">片付けで出てくるお品物</h3>
          <ItemGrid items={HOME_ITEMS} />
          <h3 className="sc-items__group">金・ブランド品も、もちろん</h3>
          <ItemGrid items={VALUE_ITEMS} />
          <div className="sc-more">
            <p>ほかにも</p>
            <ul>
              {MORE_ITEMS.map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ul>
          </div>
          <ul className="sc-anyok">
            <li>
              <i className="ri-checkbox-circle-fill" aria-hidden />
              壊れていてもOK
            </li>
            <li>
              <i className="ri-checkbox-circle-fill" aria-hidden />
              古くてもOK
            </li>
            <li>
              <i className="ri-checkbox-circle-fill" aria-hidden />
              使いかけでもOK
            </li>
            <li>
              <i className="ri-checkbox-circle-fill" aria-hidden />
              1点からOK
            </li>
          </ul>
          <p className="sc-items__estate">
            <i className="ri-archive-line" aria-hidden />
            遺品整理・実家整理のお品物もまとめて
          </p>
          <p className="sc-items__note">「これも見てもらえる？」というお品物も、お気軽にご相談ください。</p>
        </section>

        {/* ───── 6. 選ばれる理由 ───── */}
        <section className="sc-section sc-section--tint" id="reasons">
          <Heading en="Reasons">
            あなたの鑑定士の
            <br />
            出張査定が選ばれる理由
          </Heading>
          <ol className="sc-reasons">
            {REASONS.map((reason, i) => (
              <li key={reason.title}>
                <span className="sc-reasons__icon">
                  <Image src={`/img/shucchou/icons/${reason.icon}.svg`} alt="" width={100} height={100} />
                </span>
                <div>
                  <span className="sc-reasons__no">理由 {i + 1}</span>
                  <h3>{reason.title}</h3>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ───── 7. 利用シーン ───── */}
        <section className="sc-section" id="cases">
          <Heading en="Cases">こんなご相談が増えています</Heading>
          <ul className="sc-scenes">
            {SCENES.map((scene) => (
              <li key={scene.text}>
                <Image src={`/img/shucchou/icons/person-${scene.person}.png`} alt="" width={256} height={256} sizes="60px" />
                <p>{chunks(`「${scene.text}」`)}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ───── 8. お約束 ───── */}
        <section className="sc-section sc-section--tint" id="promise">
          <div className="sc-promise">
            <header className="sc-heading">
              <p className="sc-heading__en">Our promise</p>
              <h2>出張査定のお約束</h2>
            </header>
            <ul>
              {PROMISES.map((promise) => (
                <li key={promise}>
                  <i className="ri-check-line" aria-hidden />
                  <span>{promise}</span>
                </li>
              ))}
            </ul>
            <p className="sc-promise__sign">
              <Image src="/img/reason04.jpg" alt="" width={1024} height={1024} sizes="90px" />
              <span>
                あなたの鑑定士
                <br />
                関目店スタッフ一同
              </span>
            </p>
          </div>
        </section>

        {/* ───── 9. お客様の声 ───── */}
        <section className="sc-section" id="voices">
          <Heading en="Voices">
            ご相談いただいた
            <br />
            お客様の声
          </Heading>
          <ul className="sc-voices">
            {VOICES.map((voice) => (
              <li key={voice.name}>
                <div className="sc-voices__head">
                  <span className={`sc-voices__face sc-voices__face--${voice.tone}`} aria-hidden>
                    {voice.name}
                  </span>
                  <div>
                    <p className="sc-voices__who">{voice.name} 様</p>
                    <p className="sc-voices__stars" aria-label={`5段階中${voice.stars}`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <i key={n} className={`ri-star-fill${n > voice.stars ? " is-off" : ""}`} aria-hidden />
                      ))}
                    </p>
                  </div>
                  <span className="sc-voices__src">Google の口コミより</span>
                </div>
                <p className="sc-voices__text">
                  {voice.lines.map((line, i) =>
                    line === "（中略）" ? (
                      <span key={i} className="sc-voices__skip">
                        {line}
                      </span>
                    ) : (
                      <span key={i} className={line.startsWith("^") ? "sc-voices__fit" : undefined}>
                        {marked(line.replace(/^\^/, ""))}
                      </span>
                    ),
                  )}
                </p>
                {voice.note && <p className="sc-voices__foot">{voice.note}</p>}
              </li>
            ))}
          </ul>
          <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="sc-voices__more">
            Google の口コミをもっと見る
            <i className="ri-external-link-line" aria-hidden />
          </a>
        </section>

        {/* ───── 10. 問い合わせ ───── */}
        <section className="sc-contact" id="contact">
          <header className="sc-heading sc-heading--light">
            <p className="sc-heading__en">Contact</p>
            <h2>
              まずはお気軽に
              <br />
              ご相談ください
            </h2>
          </header>
          <div className="sc-contact__guide">
            <p>
              <b>ご相談だけでも歓迎です</b>
              <small>売るかどうかは、査定額を見てからお決めください。</small>
            </p>
            <Image src="/img/shucchou/staff-guide.png" alt="" width={560} height={536} sizes="180px" />
          </div>
          <div className="sc-contact__panel">
            <Cta />
            <a href={TEL_HREF} className="sc-contact__tel">
              <small>通話無料・お電話でのご相談</small>
              <span>
                <i className="ri-phone-fill" aria-hidden />
                {TEL}
              </span>
              <small>受付 10:00〜19:00（水曜定休）</small>
            </a>
          </div>
        </section>

        {/* ───── 11. 対応エリア ───── */}
        <section className="sc-section" id="area">
          <Heading en="Area">出張対応エリア</Heading>
          <div className="sc-area">
            <p className="sc-area__big">
              <i className="ri-map-pin-2-fill" aria-hidden />
              <span>
                <b>大阪府全域</b>へ
                <br />
                出張査定に伺います
              </span>
            </p>
            <svg className="sc-area__map" viewBox="0 0 250 372" role="img" aria-label="大阪府全域のイメージ図">
              <g className="sc-area__regions">
                <polygon className="is-a" points="150,10 190,45 215,70 200,105 165,125 130,130 112,120 95,80 110,40" />
                <polygon className="is-b" points="165,125 200,105 215,70 235,110 230,160 195,160 172,150" />
                <polygon className="is-c" points="130,130 165,125 172,150 168,185 140,195 125,195 115,170 118,145" />
                <polygon className="is-a" points="172,150 195,160 230,160 225,200 190,205 168,185" />
                <polygon className="is-b" points="168,185 190,205 225,200 220,250 215,300 205,320 160,330 150,280 155,230 150,200 140,195" />
                <polygon className="is-a" points="125,195 140,195 150,200 155,230 150,280 160,330 110,340 60,360 20,350 45,320 75,280 105,240" />
              </g>
              <g className="sc-area__label">
                <text x="155" y="82">北摂</text>
                <text x="203" y="136">北河内</text>
                <text x="200" y="186">中河内</text>
                <text x="187" y="262">南河内</text>
                <text x="104" y="302">堺・泉州</text>
                <text x="143" y="181">大阪市</text>
              </g>
              <g transform="translate(152 142)">
                <path className="sc-area__pin" d="M0 15C-6 7.5-8 4-8 0a8 8 0 0 1 16 0c0 4-2 7.5-8 15z" />
                <circle cx="0" cy="0" r="3" />
              </g>
              <g className="sc-area__shop">
                <line x1="152" y1="142" x2="62" y2="150" />
                <text x="58" y="146">関目店</text>
                <text x="58" y="161" className="is-small">（城東区）</text>
              </g>
            </svg>
            <dl className="sc-area__list">
              {AREAS.map((area) => (
                <div key={area.name}>
                  <dt>{area.name}</dt>
                  <dd>{area.towns}</dd>
                </div>
              ))}
            </dl>
            <p className="sc-area__sub">
              店舗は関目（大阪市城東区）にあります。
              <br />
              詳しくはお問い合わせください。
            </p>
          </div>
        </section>
      </main>

      {/* ───── 12. 店舗情報・フッター ───── */}
      <footer className="sc-footer">
        <Image src="/img/logo-white.svg" alt="あなたの鑑定士" width={190} height={38} />
        <dl>
          {SHOP_ROWS.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>
                {row.value.map((chunk) => (
                  <span key={chunk}>{chunk}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <nav aria-label="フッターメニュー">
          <Link href="/privacy">個人情報保護方針</Link>
        </nav>
        <p className="sc-footer__copy">© {new Date().getFullYear()} あなたの鑑定士 All Rights Reserved.</p>
      </footer>

      {/* PC では左右の余白に、店の紹介と連絡先を固定で出す（スマホでは出さない） */}
      <aside className="sc-side sc-side--left">
        <Image src="/img/logo-red.svg" alt="あなたの鑑定士" width={220} height={44} />
        <p className="sc-side__eyebrow">
          <i className="ri-map-pin-2-fill" aria-hidden />
          大阪府全域対応の出張買取
        </p>
        <p className="sc-side__copy">
          片付けで
          <br />
          出てきた物、まとめて
          <br />
          <em>出張査定</em>します。
        </p>
        <ul className="sc-side__checks">
          <li>
            <i className="ri-checkbox-circle-fill" aria-hidden />
            査定無料・出張費無料
          </li>
          <li>
            <i className="ri-checkbox-circle-fill" aria-hidden />
            しつこい営業なし
          </li>
          <li>
            <i className="ri-checkbox-circle-fill" aria-hidden />
            売るかどうかは査定後でOK
          </li>
        </ul>
        <nav className="sc-side__nav" aria-label="ページ内メニュー">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              <i className="ri-arrow-right-s-line" aria-hidden />
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      <aside className="sc-side sc-side--right">
        <div className="sc-side__card">
          <p className="sc-side__label">
            <i className="ri-phone-fill" aria-hidden />
            お電話（通話無料）
          </p>
          <a href={TEL_HREF} className="sc-side__tel">
            {TEL}
          </a>
          <p className="sc-side__hours">受付 10:00〜19:00（水曜定休）</p>

          <p className="sc-side__label sc-side__label--line">
            <i className="ri-line-fill" aria-hidden />
            LINEで気軽に相談
          </p>
          <a href={LINE_HREF} target="_blank" rel="noopener noreferrer" className="sc-side__qr">
            <Image src="/img/shucchou/line-qr.svg" alt="LINE 友だち追加の QR コード" width={290} height={290} unoptimized />
          </a>
          <p className="sc-side__hint">スマホのカメラで読み取ると、友だち追加できます</p>
        </div>
      </aside>

      {/* いつでも問い合わせに手が届くようにする */}
      <div className="sc-dock">
        <a href={TEL_HREF} className="sc-dock__tel">
          <i className="ri-phone-fill" aria-hidden />
          <span>
            <small>通話無料</small>
            電話で申し込む
          </span>
        </a>
        <a href={LINE_HREF} target="_blank" rel="noopener noreferrer" className="sc-dock__line">
          <i className="ri-line-fill" aria-hidden />
          <span>
            <small>24時間受付</small>
            LINEで相談
          </span>
        </a>
      </div>
    </div>
  );
}
