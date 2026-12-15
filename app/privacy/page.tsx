import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./privacy.css";
import { phrased } from "@/app/_text/phrase";

// 出張査定の LP と合わせて公開するまでは、検索エンジンに載せない
export const metadata: Metadata = {
  title: "個人情報保護方針｜あなたの鑑定士 関目店",
  description: "あなたの鑑定士 関目店（株式会社シラサギ）の個人情報保護方針です。",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: false },
};

const TEL = "0120-921-464";
const TEL_HREF = "tel:0120921464";
const ENACTED = "2026年11月30日";
const REVISED = "2026年12月15日";

// 本文。text は段落、list は箇条書き
const SECTIONS: { title: string; text?: string[]; list?: string[]; after?: string[] }[] = [
  {
    title: "1. 取得する個人情報",
    text: ["当店は、査定・買取のご相談やお取引にあたり、次の情報をお預かりすることがあります。"],
    list: [
      "お名前、ご住所、電話番号、メールアドレス",
      "LINE でご連絡いただいた場合の表示名、メッセージの内容、お送りいただいた写真",
      "お買取りの際に確認する本人確認書類の内容（ご職業、生年月日などを含みます）",
      "お品物の内容、査定額、お取引の記録",
    ],
  },
  {
    title: "2. 利用目的",
    text: ["お預かりした個人情報は、次の目的の範囲内で利用します。"],
    list: [
      "査定・買取のご相談への回答、出張査定の日程調整とご訪問",
      "お買取りのお手続きと、代金のお支払い",
      "古物営業法に基づく本人確認と、取引記録の作成・保存",
      "お問い合わせへの対応、お取引後のご連絡",
      "当店のサービスやキャンペーンのご案内",
    ],
    after: ["ご案内が不要な場合は、お電話または LINE でお申し出ください。すみやかに停止します。"],
  },
  {
    title: "3. 第三者への提供",
    text: ["当店は、次の場合を除き、ご本人の同意なく個人情報を第三者に提供しません。"],
    list: [
      "法令に基づく場合（古物営業法に基づき、警察から照会を受けた場合などを含みます）",
      "人の生命、身体または財産を守るために必要で、ご本人の同意を得ることが難しい場合",
      "国の機関や地方公共団体などが法令の定める事務を行うことに協力する必要がある場合",
    ],
  },
  {
    title: "4. 業務の委託",
    text: [
      "利用目的の達成に必要な範囲で、個人情報の取り扱いを外部に委託することがあります。その場合は、委託先を適切に選び、必要な監督を行います。",
    ],
  },
  {
    title: "5. 安全管理",
    text: [
      "個人情報の漏えい、紛失、改ざんを防ぐため、書類の施錠保管、情報を扱う者の限定など、必要な安全管理の措置をとります。取引記録は、法令で定められた期間保存したのち、適切な方法で廃棄します。",
    ],
  },
  {
    title: "6. アクセス解析ツールと広告配信サービスの利用",
    text: [
      "当サイトは、ご利用状況を把握してサービスを改善するため、Google アナリティクスと Microsoft Clarity を利用しています。Cookie などを使って、閲覧されたページ、ボタンが押された回数、ページ内でのスクロールやタップの位置などを集めますが、個人を特定する情報は含みません。これらの情報は Google および Microsoft にも送られ、各社のプライバシーポリシー（Google：https://policies.google.com/privacy、Microsoft：https://privacy.microsoft.com/privacystatement）に従って取り扱われます。Cookie は、ブラウザの設定で無効にできます。",
      // LINEヤフー広告の「広告データ利用基準 第2章第2節」で、タグを置くサイトに書くよう求められている 2 点（取得・利用することと、オプトアウトの手段）
      "また当サイトは、LINEヤフー株式会社をはじめとする第三者が提供する広告配信サービス（LINEヤフー広告）を利用しています。そのため、これらの第三者が Cookie などによって、当サイトへの訪問や行動の履歴（閲覧されたページ、電話や LINE のボタンが押されたことなど）を取得、利用することがあります。取得された情報は、各社のプライバシーポリシーに従って取り扱われます。これらの情報を広告配信に使うことは、LINEヤフー株式会社のオプトアウトのページ（https://btoptout.yahoo.co.jp/optout/index.html）から停止できます。",
    ],
  },
  {
    title: "7. 開示・訂正・利用停止などのご請求",
    text: [
      "ご本人から、ご自身の個人情報について開示、訂正、追加、削除、利用の停止などのご請求があった場合は、ご本人であることを確認したうえで、法令に従ってすみやかに対応します。下記の窓口までご連絡ください。",
    ],
  },
  {
    title: "8. この方針の変更",
    text: [
      "法令の改正やサービス内容の変更に合わせて、この方針を見直すことがあります。変更した場合は、このページでお知らせします。",
    ],
  },
];

export default function PrivacyPage() {
  return phrased(
    <div className="pv">
      <header className="pv-top">
        <Link href="/lp/shucchou-kaitori" aria-label="出張査定のページへ戻る">
          <Image src="/img/logo-red.svg" alt="あなたの鑑定士" width={140} height={28} preload />
        </Link>
      </header>

      <main className="pv-main">
        <p className="pv-en">Privacy policy</p>
        <h1>個人情報保護方針</h1>
        <p className="pv-lead">
          あなたの鑑定士 関目店（運営：株式会社シラサギ。以下「当店」）は、お客様からお預かりする個人情報を大切に扱います。個人情報の保護に関する法律、古物営業法その他の法令を守り、次の方針に従って取り扱います。
        </p>

        {SECTIONS.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.text?.map((line) => (
              <p key={line}>{line}</p>
            ))}
            {section.list && (
              <ul>
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.after?.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </section>
        ))}

        <section>
          <h2>9. お問い合わせ窓口</h2>
          <dl className="pv-contact">
            <div>
              <dt>事業者</dt>
              <dd>株式会社シラサギ（あなたの鑑定士 関目店）</dd>
            </div>
            <div>
              <dt>所在地</dt>
              <dd>
                〒536-0007
                <br />
                大阪市城東区成育5丁目9-11 HAKU関目駅前1F
              </dd>
            </div>
            <div>
              <dt>電話</dt>
              <dd>
                <a href={TEL_HREF}>{TEL}</a>
                <br />
                受付 10:00〜19:00（水曜定休）
              </dd>
            </div>
          </dl>
        </section>

        <p className="pv-date">制定日：{ENACTED}　改定日：{REVISED}</p>

        <Link href="/lp/shucchou-kaitori" className="pv-back">
          <i className="ri-arrow-left-s-line" aria-hidden />
          出張査定のページへ戻る
        </Link>
      </main>

      <footer className="pv-footer">© {new Date().getFullYear()} あなたの鑑定士 All Rights Reserved.</footer>
    </div>
  );
}
