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

const NAV = [
  { href: "#items", label: "買取品目" },
  { href: "#flow", label: "ご利用の流れ" },
  { href: "#shop", label: "店舗情報" },
];

// 説明文の「|」は文節の区切り（ここでなら折り返してよい場所）。<Phrases> で表示する
const ITEMS = [
  { img: "/img/item-bag.jpg", title: "ブランド|バッグ・小物", text: "ルイ・ヴィトン、|シャネル、|エルメス、|グッチ、|プラダなど" },
  { img: "/img/item-watch.jpg", title: "ブランド|時計", text: "ロレックス、|オメガ、|カルティエ、|パネライなど" },
  { img: "/img/item-jewelry.jpg", title: "金・|プラチナ・|宝石", text: "金製品、|プラチナ、|ダイヤモンド、|真珠、|ルビーなど" },
  { img: "/img/item-wear.jpg", title: "ブランド衣類・|着物", text: "シャネル、|ヴァレンティノ、|着物・|振袖・|帯など" },
  { img: "/img/item-other.jpg", title: "その他|ブランド品", text: "バカラ、|ウェッジウッド、|食器・|置物、|絵画など" },
];

const STEPS = [
  { Icon: VisitIcon, no: "01", title: "ご来店", text: "お品物を|お持ちになり、|お気軽に|ご来店ください。", point: "予約不要", tone: "rn-step--red" },
  { Icon: AppraiseIcon, no: "02", title: "無料査定", text: "専門の|鑑定士が、|丁寧に|査定いたします。", point: "相談無料", tone: "rn-step--crimson" },
  { Icon: CashIcon, no: "03", title: "現金でお支払い", text: "査定後、|その場で|現金にて|お支払いします。", point: "査定だけでもOK", tone: "rn-step--pink" },
];

// Google の口コミ（一部抜粋）。==〜== は黄色のマーカー、"（中略）" は省略した印
const REVIEWS = [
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
];

// 値は「行」の配列で、行の中は「ここでなら折り返してよい」かたまりの配列。
// かたまりの途中では折り返さないので、「1F」や「徒歩1分」だけが次の行に落ちることがない
const SHOP_ROWS = [
  { icon: "ri-map-pin-line", label: "住所", value: [["〒536-0007"], ["大阪市城東区成育5丁目9-11 ", "HAKU関目駅前1F"]] },
  { icon: "ri-time-line", label: "営業時間", value: [["10:00〜19:00"]] },
  { icon: "ri-calendar-close-line", label: "定休日", value: [["水曜日"]] },
  { icon: "ri-train-line", label: "アクセス", value: [["関目成育駅 徒歩1分／", "関目駅 徒歩1分"]] },
];

const MAP_URL = "https://www.google.com/maps?cid=1811997118710577813";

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

/** 区切りの「|」を取りのぞいた文（画像の alt など、文字だけを使うところ用） */
function plain(text: string) {
  return text.replaceAll("|", "");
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

// タイトルや説明文（検索・SNS 用）は app/layout.tsx にある
export default function HomePage() {
  return (
    <main className="rn-root rp-root">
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
          <a href="tel:0120921464" className="rn-header-cta">
            無料査定
            <Arrow />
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
              <Phrases text="ブランド品から|衣類、|貴金属、|食器まで|幅広く|査定しております。" />
            </p>
          </div>
          <ul className="rn-items" data-rp>
            {ITEMS.map((it, i) => (
              <li key={it.title} className="rn-item" style={{ "--i": i } as CSSProperties}>
                <ItemPhoto src={it.img} alt={plain(it.title)} />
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
                <Image src="/img/renewal/bag-chanel-matelasse.png" alt="" fill sizes="(max-width: 768px) 45vw, 250px" className="object-contain" />
              </div>
              <div className="rn-concept-bag rn-concept-bag--right">
                <Image src="/img/renewal/bag-alma-bb.png" alt="" fill sizes="(max-width: 768px) 30vw, 170px" className="object-contain" />
              </div>
              <div className="rn-concept-bag rn-concept-bag--left">
                <Image src="/img/renewal/bag-mini-kelly2.png" alt="" fill sizes="(max-width: 768px) 35vw, 190px" className="object-contain" />
              </div>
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
