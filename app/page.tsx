import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
// トップページの部品とスタイルは app/_home/ にまとめてある（_ ではじまるフォルダは URL にならない）
import Decos from "./_home/components/Decos";
import Enhance from "./_home/components/Enhance";
import HeroMovie from "./_home/components/HeroMovie";
import ItemPhoto from "./_home/components/ItemPhoto";
import Parallax from "./_home/components/Parallax";
import SakuraFall from "./_home/components/SakuraFall";
import Silk from "./_home/components/Silk";
import { AppraiseIcon, CashIcon, VisitIcon } from "./_home/components/StepIcons";
// renewal.css が見た目（色・余白・文字）、plus.css がその上に足す動き
import "./_home/renewal.css";
import "./_home/plus.css";
import JsonLd from "./_seo/JsonLd";
import { faqLd, shopLd, websiteLd } from "./_seo/business";

// タイトルや説明文は app/layout.tsx のものを使う。ここでは正式な URL だけを足す
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const NAV = [
  { href: "#items", label: "買取品目" },
  { href: "#flow", label: "ご利用の流れ" },
  { href: "#shop", label: "店舗情報" },
];

// 説明文の「|」は文節の区切り（ここでなら折り返してよい場所）。<Phrases> で表示する
// alt は写真に写っているもの（ブランド名は、ロゴや箱で見て分かるものだけ）
const ITEMS = [
  {
    img: "/img/item-bag.jpg",
    alt: "ルイ・ヴィトンのバッグ、革の財布、シャネルのイヤリング",
    title: "ブランド|バッグ・小物",
    text: "ルイ・ヴィトン、|シャネル、|エルメス、|グッチ、|プラダなど",
  },
  { img: "/img/item-watch.jpg", alt: "ロレックスとカルティエの腕時計", title: "ブランド|時計", text: "ロレックス、|オメガ、|カルティエ、|パネライなど" },
  {
    img: "/img/item-jewelry.jpg",
    alt: "金のネックレスと指輪、ダイヤモンドの指輪",
    title: "金・|プラチナ・|宝石",
    text: "金製品、|プラチナ、|ダイヤモンド、|真珠、|ルビーなど",
  },
  {
    img: "/img/item-wear.jpg",
    alt: "シャネルのツイードジャケットとエスパドリーユ",
    title: "ブランド衣類・|着物",
    text: "シャネル、|ヴァレンティノ、|着物・|振袖・|帯など",
  },
  {
    img: "/img/item-other.jpg",
    alt: "ウェッジウッドのティーセットと、バカラのグラス",
    title: "その他|ブランド品",
    text: "バカラ、|ウェッジウッド、|食器・|置物、|絵画など",
  },
];

// 写真つきの 5 つに加えて、小さく並べる品目。古銭と商品券の写真は、出張査定LP 用の正方形のもの
const SUB_ITEMS = [
  { img: "/img/shucchou/items/coin.webp", alt: "記念金貨", title: "古銭・|記念金貨", text: "御在位10万円金貨、|記念硬貨、|旧銀貨など" },
  {
    img: "/img/shucchou/items/ticket.webp",
    alt: "全国百貨店共通商品券",
    title: "商品券・|切手",
    text: "百貨店の|商品券、|金券、|切手など",
  },
  { img: "/img/item-toreca.jpg", alt: "ポケモンカードゲームのパック", title: "トレーディング|カード", text: "ポケモンカード、|ワンピースカードなど" },
];

const STEPS = [
  { Icon: VisitIcon, no: "01", title: "ご来店", text: "お品物を|お持ちになり、|お気軽に|ご来店ください。", point: "予約不要", tone: "rn-step--red" },
  { Icon: AppraiseIcon, no: "02", title: "無料査定", text: "専門の|鑑定士が、|丁寧に|査定いたします。", point: "相談無料", tone: "rn-step--crimson" },
  { Icon: CashIcon, no: "03", title: "現金でお支払い", text: "査定後、|その場で|現金にて|お支払いします。", point: "査定だけでもOK", tone: "rn-step--pink" },
];

// Google の口コミ（一部抜粋）。==〜== は黄色のマーカー、"（中略）" は省略した印
const REVIEWS: { name: string; tone: string; stars: number; lines: string[]; note?: string }[] = [
  {
    name: "S",
    tone: "rn-review-avatar--red",
    stars: 5,
    lines: [
      "初めて伺いました。",
      "オーナーの方が対応してくださり、",
      "指輪二本を売却させていただきました。",
      "他店とは専門知識が違い==納得いく売却価格==でした。",
      "（中略）",
      "プロの鑑定士さんに出会えた事に感謝致します。",
      "==凄く安心できるお店==です。",
    ],
  },
  {
    name: "M",
    tone: "rn-review-avatar--gold",
    stars: 4,
    lines: [
      "スタッフの方の対応が==とても親切==で、",
      "査定の内容もきちんと説明してくださいました。",
      "（中略）",
      "全く急かされることなく、",
      "==自分のペースで考えさせてもらえた==のが助かりました。",
      "商品券については==広告どおり100%で==",
      "==買い取ってもらえた==上に、切手の方も",
      "思っていたより高い金額を提示していただけて、",
      "結果的にこちらでお願いしてよかったと感じています。",
    ],
    // 口コミに出てくる「商品券 100%」は常設ではないので、誤解のないよう添える（出張査定LP と同じ文）
    note: "※ 商品券の100%買取は、過去に行ったイベントです。定期的に行っていますが、時期によっては実施していない場合があります。",
  },
];

const FAQS = [
  { q: "予約は|必要ですか？", a: "予約なしでも|ご来店いただけます。|※営業時間 10:00〜19:00|（水曜定休）" },
  {
    q: "壊れた|品物も|査定できますか？",
    a: "はい。|状態によって|査定額は|変わりますが、|傷や|使用感がある|お品物でも|査定可能です。|まずは|一度|お持ちください。",
  },
  {
    q: "査定だけでも|大丈夫ですか？",
    a: "はい。|査定だけの|ご来店も|歓迎しております。|金額を|確認してから|売るかどうか|決めていただけます。",
  },
  {
    q: "査定料や|手数料は|かかりますか？",
    a: "いいえ。|査定料・|手数料は|すべて|無料です。|ご納得いただけなかった|場合でも、|費用は|一切|かかりません。",
  },
  {
    q: "その場で|現金を|受け取る|ことは|できますか？",
    a: "はい。|査定額に|ご納得いただけましたら、|その場で|現金にて|お支払いします。|ご希望に応じて|銀行振込にも|対応しております。",
  },
  {
    q: "買取の|際に|必要な|ものは|ありますか？",
    a: "古物営業法の|規定により、|お買取の際は|本人確認書類|（運転免許証・|マイナンバーカードなど）が|必要です。|査定のみの|場合は|不要です。",
  },
  {
    q: "刻印の|ない|金や|プラチナも|売れますか？",
    a: "はい。|刻印が|消えている|ものや、|刻印の|ない|ものも、|素材を|確認した|うえで|お買い取りしています。|お品物に|よっては、|専門の|業者に|確認を|取るため、|お時間を|いただく|ことが|あります。",
  },
  {
    q: "鑑定書や|保証書、|箱が|なくても|売れますか？",
    a: "はい。|鑑定書・|保証書・|箱が|なくても、|ブランド品・|宝石・|時計を|お買い取りできます。|お手元に|ある|場合は、|査定の|参考に|なりますので、|一緒に|お持ちください。",
  },
  {
    q: "店頭と|出張査定、|どちらを|選べば|よいですか？",
    a: "1点から|数点で、|すぐに|金額を|知りたい|方は、|予約不要の|店頭が|向いています。|量が|多い、|重くて|運べない、|店まで|行くのが|難しい、|ご実家の|片付けで|まとめて|見てほしい、|という|方は、|出張査定を|ご利用ください。|なお、|お品物を|送っていただく|宅配買取は|行っていません。",
  },
  {
    q: "チラシの|価格と、|当日の|査定額が|違う|ことは|ありますか？",
    a: "相場は|日々|変動するため、|チラシの|価格と|当日の|査定額が|変わる|ことは|あります。|当店は、|目を引くためだけの|価格ではなく、|実際の|買取を|想定した|「正直価格」を|掲載し、|査定の|根拠を|丁寧に|ご説明します。",
  },
  {
    q: "出張査定は|していますか？|費用は|かかりますか？",
    a: "はい。|大阪府全域の|ご自宅へ|鑑定士が|伺います。|出張費・|査定料は|無料で、|金額に|ご納得いただけない|場合は、|お売りいただかなくて|大丈夫です。",
  },
];

// 値は「行」の配列で、行の中は「ここでなら折り返してよい」かたまりの配列。
// かたまりの途中では折り返さないので、「1F」や「徒歩1分」だけが次の行に落ちることがない
const SHOP_ROWS = [
  { icon: "ri-map-pin-line", label: "住所", value: [["〒536-0007"], ["大阪市城東区成育5丁目9-11 ", "HAKU関目駅前1F"]] },
  { icon: "ri-time-line", label: "営業時間", value: [["10:00〜19:00"]] },
  { icon: "ri-calendar-close-line", label: "定休日", value: [["水曜日"]] },
  { icon: "ri-train-line", label: "アクセス", value: [["関目成育駅 徒歩1分／", "関目駅 徒歩1分"]] },
  { icon: "ri-shield-check-line", label: "古物商許可", value: [["兵庫県公安委員会 ", "第631612200032号"]] },
];

const MAP_URL = "https://www.google.com/maps?cid=1811997118710577813";
// LINE 公式アカウントの友だち追加
const LINE_URL = "https://lin.ee/S1UuIhV";
// 出張査定LP（/lp/shucchou-kaitori）と個人情報保護方針（/privacy）には、ここからリンクしない。
// どちらも運営会社名が載っていて、LINE 広告から来た人だけに見せるページのため（2027年7月までは会社名を公表しない）

function marked(line: string) {
  return line.split("==").map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

/**
 * 「|」で区切った文節ごとにまとめ、文節の途中では折り返さないようにする。
 * Chrome には word-break: auto-phrase があるが、iPhone の Safari は対応していないため、区切りは文の中に書いておく
 */
function Phrases({ text }: { text: string }) {
  return text.split("|").map((p, i) => (
    <span key={i} className="rp-ph">
      {p}
    </span>
  ));
}

/**
 * 長い文を、意味の切れ目「/」でまとまりに分ける。タブレット以上の幅では、まとまりの途中では折り返さず、切れ目で改行する。
 * （文節だけで区切ると、「〜を想定した」のあとのような半端な所で折れてしまうため）
 * スマホでは切れ目を使わず、文節「|」で折り返す
 */
function Clauses({ text }: { text: string }) {
  return text.split("/").map((c, i) => (
    <span key={i} className="rn-clause">
      <Phrases text={c} />
    </span>
  ));
}

/** 縦書きの見出しを 1 文字ずつに分ける（上から順に現れるようにするため） */
function Chars({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span key={i} className="rp-char" style={{ "--i": i + offset } as CSSProperties}>
          {ch}
        </span>
      ))}
    </>
  );
}

function Arrow() {
  return <i className="ri-arrow-right-line" aria-hidden />;
}

// フリーダイヤルのマーク（いただいた toll-free-white.svg のまま）。白い面で、線と輪は抜いてあるので下の色が見える
function FreeDialMark() {
  return (
    <svg className="rn-fd" viewBox="17.5 18 91 60" aria-hidden>
      <path
        fill="#fff"
        fillRule="evenodd"
        d="M 17.5 18 L 17.5 27.515625 C 24.951318 27.593808 32.778143 29.40827 39.632812 32.546875 C 46.379028 29.347149 54.445152 27.5 63 27.5 C 71.554848 27.5 79.620974 29.347149 86.367188 32.546875 C 93.221858 29.40827 101.04869 27.593808 108.5 27.515625 L 108.5 18 L 17.5 18 z M 63 33.5 C 56.991097 33.5 51.2953 34.580483 46.279297 36.320312 C 52.698651 40.746139 57.5 46.797542 57.5 54.300781 C 57.5 63.637145 49.699219 71 40.199219 71 C 30.699219 71 22.900391 63.637145 22.900391 54.300781 C 22.900391 47.061288 27.097764 40.933147 33.183594 36.416016 C 28.124282 34.655206 22.631252 33.579998 17.5 33.513672 L 17.5 78 L 108.5 78 L 108.5 33.513672 C 103.36874 33.579998 97.875718 34.655206 92.816406 36.416016 C 98.902236 40.933147 103.09961 47.061288 103.09961 54.300781 C 103.09961 63.637145 95.300781 71 85.800781 71 C 76.300781 71 68.5 63.637145 68.5 54.300781 C 68.5 46.797542 73.301349 40.746139 79.720703 36.320312 C 74.7047 34.580483 69.008903 33.5 63 33.5 z M 39.707031 39.232422 C 39.370201 39.424982 38.967833 39.574884 38.644531 39.775391 C 32.418037 43.63696 28.900391 48.661651 28.900391 54.300781 C 28.900391 60.364418 33.699219 65 40.199219 65 C 46.699219 65 51.5 60.364418 51.5 54.300781 C 51.5 48.644443 47.338613 43.538818 40.626953 39.673828 C 40.341434 39.509409 40.000509 39.391154 39.707031 39.232422 z M 86.292969 39.232422 C 85.999491 39.391154 85.658566 39.509409 85.373047 39.673828 C 78.661387 43.538818 74.5 48.644443 74.5 54.300781 C 74.5 60.364418 79.300781 65 85.800781 65 C 92.300781 65 97.099609 60.364418 97.099609 54.300781 C 97.099609 48.661651 93.581963 43.63696 87.355469 39.775391 C 87.032167 39.574884 86.629799 39.424982 86.292969 39.232422 z"
      />
    </svg>
  );
}

// タイトルや説明文（検索・SNS 用）は app/layout.tsx にある
export default function HomePage() {
  return (
    <main className="rn-root rp-root">
      {/* 検索エンジン・AI 向けの店舗情報と、よくある質問（画面には出ない） */}
      <JsonLd items={[shopLd, websiteLd, faqLd(FAQS)]} />
      <Parallax />
      <Enhance />
      <div className="rp-progress" aria-hidden />
      {/* ===== ヘッダー ===== */}
      <header className="rn-header">
        <div className="rn-header-inner">
          <a href="#top" aria-label="あなたの鑑定士 トップへ">
            <Image src="/img/logo-red.svg" alt="あなたの鑑定士" width={150} height={30} className="rn-header-logo" />
          </a>

          <nav className="rn-header-nav" aria-label="メニュー">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <a href="tel:0120921464" className="rn-header-tel">
            <span className="rn-header-tel-num">
              <FreeDialMark />
              0120-921-464
            </span>
            <span className="rn-header-tel-note">担当スタッフが丁寧に対応いたします</span>
          </a>

          <details className="rn-menu group">
            <summary>
              <span className="sr-only">メニュー</span>
              <i className="ri-menu-line group-open:hidden" aria-hidden />
              <i className="ri-close-line hidden group-open:block" aria-hidden />
            </summary>
            <div className="rn-menu-panel">
              {NAV.map((n) => (
                <a key={n.href} href={n.href}>
                  {n.label}
                </a>
              ))}
              <a href="tel:0120921464" className="rn-menu-tel">
                <i className="ri-phone-fill" aria-hidden />
                0120-921-464
              </a>
            </div>
          </details>
        </div>
      </header>

      {/* ===== ヘッダー下（ブランドCM と、その下のコピー） ===== */}
      <section id="top" className="rn-hero">
        <HeroMovie />
        {/* CM にもテロップが入るので、コピーは動画に重ねずに下へ */}
        <div className="rn-hero-body">
          <Decos seed={11} tone="white" small={7} big={false} mouse />
          <SakuraFall />
          <div className="rn-hero-copy" data-rp>
            <h1 className="rn-hero-title" aria-label="心をこめた、お買い取り。">
              <span aria-hidden>
                <Chars text="心をこめた、" />
              </span>
              <span aria-hidden>
                <Chars text="お買い取り。" offset={6} />
              </span>
            </h1>
          </div>
          {/* 何の店で、どこにあるか。検索エンジンや AI がまず読むところなので、言葉ではっきり書く */}
          <p className="rn-hero-lead">
            <Phrases text="大阪市城東区・|関目駅 徒歩1分の|買取専門店" />
            <span>
              <Phrases text="ブランド品・|時計・|金・貴金属を、|査定無料・|手数料無料で|お買い取りします。" />
            </span>
          </p>
        </div>
      </section>

      {/* ===== 買取品目 ===== */}
      <section id="items" className="rn-section rn-section--items">
        <Decos seed={3} tone="gray" />
        <div className="rn-wrap rn-reveal">
          <div className="rn-heading">
            <p className="rn-heading-en rn-heading-en--top">ITEMS</p>
            <h2 className="rn-heading-title">買取品目</h2>
            <p className="rn-heading-lead">
              <Phrases text="ブランド品から|貴金属、|古銭、|商品券、|トレカまで|幅広く|査定しております。" />
            </p>
          </div>
          <ul className="rn-items" data-rp>
            {ITEMS.map((it, i) => (
              <li key={it.title} className="rn-item" style={{ "--i": i } as CSSProperties}>
                <ItemPhoto src={it.img} alt={it.alt} />
                <div className="rn-item-body">
                  <h3 className="rn-item-title">
                    <Phrases text={it.title} />
                  </h3>
                  <p className="rn-item-text">
                    <Phrases text={it.text} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <ul className="rn-subitems">
            {SUB_ITEMS.map((it) => (
              <li key={it.title} className="rn-subitem">
                <span className="rn-subitem-photo">
                  <Image src={it.img} alt={it.alt} width={360} height={360} sizes="64px" />
                </span>
                <div>
                  <h3 className="rn-item-title">
                    <Phrases text={it.title} />
                  </h3>
                  <p className="rn-item-text">
                    <Phrases text={it.text} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="rn-items-note">
            <Phrases text="その他の|お品物も、|お気軽に|ご相談ください。" />
          </p>
        </div>
      </section>

      {/* ===== CONCEPT ===== */}
      <section id="concept" className="rn-section rn-section--concept">
        <Decos seed={4} tone="white" />
        <div className="rn-wrap rn-reveal">
          <div className="rn-concept">
            <div>
              <h3 className="rn-concept-title">お品物にも、想いにも。</h3>
              <p className="rn-concept-text">
                大切にされてきたお品物を、
                <br />
                次に必要としてくれる誰かのもとへ。
                <br />
                私たちは、その価値だけでなく、
                <br />
                そこに込められた想いも大切にお買い取りし、
                <br />
                次の物語へとつないでいます。
              </p>
            </div>
            <div className="rn-concept-visual" aria-hidden data-rp>
              {/* 次の人へつなぐ赤い糸。左下から立ちのぼり、バッグの後ろでくるっと輪を描いて、右の端の先まで伸びていく */}
              <svg className="rp-thread" viewBox="0 0 480 400" aria-hidden>
                <path
                  pathLength={1}
                  d="M-40 336 C30 210 120 74 250 62 C362 52 446 122 424 204 C407 266 330 272 318 216 C308 166 372 132 442 162 C524 198 566 286 668 272 C760 259 800 176 900 188 S1080 250 1200 214 S1420 168 1560 204 S1780 250 1900 212"
                />
              </svg>
              <div className="rn-concept-bag rn-concept-bag--back">
                <Image src="/img/renewal/bag-chanel-matelasse.png" alt="シャネルのマトラッセ" fill sizes="(max-width: 768px) 45vw, 250px" className="object-contain" />
              </div>
              <div className="rn-concept-bag rn-concept-bag--right">
                <Image src="/img/renewal/bag-alma-bb.png" alt="ルイ・ヴィトンのアルマBB" fill sizes="(max-width: 768px) 30vw, 170px" className="object-contain" />
              </div>
              <div className="rn-concept-bag rn-concept-bag--left">
                <Image src="/img/renewal/bag-mini-kelly2.png" alt="エルメスのミニケリー" fill sizes="(max-width: 768px) 35vw, 190px" className="object-contain" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 正直価格（チラシの価格と、実際の買取伝票） ===== */}
      <section id="honest" className="rn-section rn-section--honest">
        <div className="rn-wrap rn-reveal">
          <div className="rn-heading">
            <p className="rn-heading-en rn-heading-en--top">HONEST PRICE</p>
            <h2 className="rn-heading-title">正直価格</h2>
            <p className="rn-heading-lead">
              <Phrases text="広告の|金額ではなく、|実際の|買取価格で|比べてください。" />
            </p>
          </div>
          <p className="rn-honest-item">買取実例：御在位10万円金貨（昭和）1枚</p>
          <div className="rn-honest-proof" data-rp>
            <figure className="rn-honest-card">
              <figcaption>新聞折込チラシの掲載価格</figcaption>
              <div className="rn-honest-img">
                <Image
                  src="/img/shucchou/flyer-wide.jpg"
                  alt="あなたの鑑定士の新聞折込チラシ。貴金属の欄に、御在位10万円金貨 41万円と掲載"
                  width={1000}
                  height={1182}
                  sizes="(min-width: 768px) 380px, 88vw"
                />
              </div>
              <p className="rn-honest-price">
                41<small>万円</small>
              </p>
            </figure>
            <p className="rn-honest-equal" aria-label="一致">
              ＝
            </p>
            <figure className="rn-honest-card">
              <figcaption>実際の買取伝票の売却金額</figcaption>
              <div className="rn-honest-img">
                <Image
                  src="/img/shucchou/slip-full.jpg"
                  alt="実際の買取伝票。商品名 拾万円金貨 昭和 コイン、数量1、売却金額410000、合計金額 ¥410000。お客様のご住所・お名前の欄はモザイクで伏せています"
                  width={1000}
                  height={1174}
                  sizes="(min-width: 768px) 380px, 88vw"
                />
              </div>
              <p className="rn-honest-price">
                410,000<small>円</small>
              </p>
            </figure>
          </div>
          <div className="rn-honest-text">
            <p>
              <Clauses text="あなたの鑑定士は、|目を引くためだけの|大げさな|価格表示ではなく、/実際の|買取を|想定した|「正直価格」を|大切に|しています。" />
            </p>
            <p>
              <Clauses text="相場は|日々|変動するため、|広告価格と|当日の|査定額が|変わる|ことも|あります。/だからこそ、|査定の|根拠を|丁寧に|ご説明します。" />
            </p>
          </div>
          <p className="rn-honest-note">
            <Clauses text="※伝票の|個人情報は|伏せています。/買取価格は|相場や|お品物の|状態によって|変動します。" />
          </p>
        </div>
      </section>

      {/* ===== 出張査定・LINE 相談への入り口 ===== */}
      <section id="visit" className="rn-section rn-section--visit">
        <div className="rn-wrap rn-reveal">
          <div className="rn-visit">
            <div>
              <p className="rn-heading-en rn-heading-en--top">HOME VISIT</p>
              <h2 className="rn-visit-title">
                <Phrases text="ご自宅への|出張査定も|承ります。" />
              </h2>
              <p className="rn-visit-text">
                <Clauses text="大阪府全域へ、|鑑定士が|伺います。|出張費・|査定料は|無料。/量が|多い、|店まで|持って行けない、/実家の|片付けで|まとめて|見てほしい、|という|ときに|ご利用ください。" />
              </p>
            </div>
            <div className="rn-visit-btns">
              <a href="tel:0120921464" className="rn-btn">
                <i className="ri-phone-fill" aria-hidden />
                電話で相談する
              </a>
              <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="rn-btn rn-btn--line">
                <i className="ri-line-fill" aria-hidden />
                LINEで相談する
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== お客様の声（Google の口コミ） ===== */}
      <section id="reviews" className="rn-section rn-section--reviews">
        <Decos seed={7} tone="white" small={6} />
        <div className="rn-wrap rn-reveal">
          <div className="rn-heading">
            <p className="rn-heading-en rn-heading-en--top">REVIEWS</p>
            <h2 className="rn-heading-title">お客様の声</h2>
            <p className="rn-heading-lead">
              <Phrases text="Google に|寄せられた|口コミの|一部を|ご紹介します。" />
            </p>
          </div>
          <ul className="rn-reviews">
            {REVIEWS.map((r) => (
              <li key={r.name} className="rn-review" data-rp>
                <div className="rn-review-head">
                  <span className={`rn-review-avatar ${r.tone}`} aria-hidden>
                    {r.name}
                  </span>
                  <div>
                    <p className="rn-review-name">{r.name} 様</p>
                    <p className="rn-review-stars" aria-label={`5段階中${r.stars}`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <i key={n} className={`ri-star-fill${n > r.stars ? " is-off" : ""}`} aria-hidden />
                      ))}
                    </p>
                  </div>
                  <span className="rn-review-src">Google の口コミより</span>
                </div>
                <p className="rn-review-text">
                  {r.lines.map((line, i) =>
                    line === "（中略）" ? (
                      <span key={i} className="rn-review-skip">
                        {line}
                      </span>
                    ) : (
                      <span key={i} className="rn-review-line">
                        {marked(line)}
                      </span>
                    ),
                  )}
                </p>
                <span className="rn-review-quote" aria-hidden>
                  ”
                </span>
                <p className="rn-review-note">
                  <span>※ 一部抜粋しています。</span>
                  <span>お名前はイニシャルで表記しています。</span>
                </p>
                {r.note && <p className="rn-review-caution">{r.note}</p>}
              </li>
            ))}
          </ul>
          <div className="rn-reviews-more">
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="rn-btn">
              Google の口コミをもっと見る
              <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* ===== はじめてでも、安心してご利用ください ===== */}
      <section id="flow" className="rn-section rn-section--flow">
        <Decos seed={5} tone="white" small={6} />
        <div className="rn-wrap rn-reveal">
          <h2 className="rn-flow-title">
            <span>はじめてでも、</span>
            <span>安心してご利用ください。</span>
          </h2>
          <ol className="rn-steps">
            {STEPS.map((s) => (
              <li key={s.no} className={`rn-step ${s.tone}`} data-rp>
                <p className="rn-step-en">STEP {s.no}</p>
                <h3 className="rn-step-title">{s.title}</h3>
                <span className="rn-step-circle">
                  <s.Icon />
                </span>
                <p className="rn-step-text">
                  <Phrases text={s.text} />
                </p>
                <p className="rn-step-point">
                  <i className="ri-checkbox-circle-fill" aria-hidden />
                  {s.point}
                </p>
              </li>
            ))}
          </ol>
          <p className="rn-flow-note">
            <Phrases text="※お買取りの際は、|本人確認書類|（運転免許証・|マイナンバーカード・|パスポートなど）を|お持ちください。" />
          </p>

          {/* よくあるご質問 */}
          <div id="faq" className="rn-faq-wrap">
            <h2 className="rn-faq-title">よくあるご質問</h2>
            <div className="rn-faq">
              {FAQS.map((f) => (
                <details key={f.q} className="rn-faq-item">
                  <summary>
                    <span className="rn-faq-q">
                      <Phrases text={f.q} />
                    </span>
                    <i className="ri-add-line rn-faq-plus" aria-hidden />
                  </summary>
                  <p className="rn-faq-a">
                    <Phrases text={f.a} />
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SHOP INFO ===== */}
      <section id="shop" className="rn-band rn-band--blush">
        <Decos seed={6} tone="blush" />
        <div className="rn-wrap rn-reveal">
          <div className="rn-band-head">
            <h2 className="rn-band-en rn-band-en--dark">SHOP INFO</h2>
          </div>
          <div className="rn-card rn-shop">
            <div className="rn-shop-map">
              <iframe title="あなたの鑑定士 関目店の地図" src={`${MAP_URL}&hl=ja&z=17&output=embed`} loading="lazy" />
            </div>
            <div className="rn-shop-info">
              <h3 className="rn-shop-name">あなたの鑑定士 関目店</h3>
              <dl className="rn-shop-rows">
                {SHOP_ROWS.map((row) => (
                  <div key={row.label}>
                    <dt>
                      <i className={row.icon} aria-hidden />
                      <span className="sr-only">{row.label}</span>
                    </dt>
                    <dd>
                      <span className="rn-shop-label">{row.label}</span>
                      <span className="rn-shop-value">
                        {row.value.map((line) => (
                          <span className="rp-line" key={line.join("")}>
                            {line.map((chunk) => (
                              <span className="rp-chunk" key={chunk}>
                                {chunk}
                              </span>
                            ))}
                          </span>
                        ))}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              <a href="tel:0120921464" className="rn-shop-tel">
                <i className="ri-phone-fill" aria-hidden />
                0120-921-464
              </a>
              <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="rn-btn rn-shop-btn">
                店舗へのアクセス
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== フッター ===== */}
      <footer className="rn-footer">
        <Silk />
        <div className="rn-footer-inner">
          <div className="rn-footer-brand">
            <a href="#top" aria-label="あなたの鑑定士 トップへ">
              <Image src="/img/logo-red.svg" alt="あなたの鑑定士" width={200} height={40} className="rn-footer-logo" />
            </a>
            <p>大阪市城東区の買取専門店 関目店</p>
          </div>
          <nav className="rn-footer-nav" aria-label="フッターメニュー">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="rn-footer-contact">
            <p className="rn-footer-copy">
              そのお品物の、
              <br />
              次の物語を。
            </p>
          </div>
        </div>
        <div className="rn-footer-bottom">
          <div className="rn-footer-bottom-inner">
            <p>© {new Date().getFullYear()} あなたの鑑定士 All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
