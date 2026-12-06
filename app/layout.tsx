import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import ClickTracker from "./_analytics/ClickTracker";
import "./globals.css";

// GA4 の測定 ID（秘密の値ではない）。本番でだけ計測し、手元での確認中は数字に混ぜない。
// 別の ID で試したいときは NEXT_PUBLIC_GA_ID で上書きできる
const GA_ID =
  process.env.NEXT_PUBLIC_GA_ID ?? (process.env.NODE_ENV === "production" ? "G-15JQNMB252" : undefined);

const notoSans = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-noto-sans-jp",
});

const notoSerif = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-noto-serif-jp",
});

export const metadata: Metadata = {
  // 画像や canonical を「/img/ogp.jpg」のような短い書き方で指定できるようにする土台
  metadataBase: new URL("https://anata-no-kanteishi.com"),
  title: "あなたの鑑定士｜関目の買取専門店",
  description:
    "大阪市城東区成育の買取専門店「あなたの鑑定士 関目店」。ヴィトン・シャネル・エルメス・ロレックスを中心に、査定無料・相談無料・手数料0円で丁寧にご案内します。",
  // canonical（このページの正式な URL）はページごとに書く。
  // ここに書くと、すべてのページが「正式な URL はトップ」と名乗ってしまう
  // Google サーチコンソールで、サイトの持ち主であることを示す目印（消すと確認が外れる）
  verification: {
    google: "_i86gBOLce5d5rKmsuH5jgUGV41xZS09lG0AiOcRyp0",
  },
  openGraph: {
    title: "あなたの鑑定士｜関目の買取専門店",
    description:
      "大阪市城東区成育の買取専門店「あなたの鑑定士 関目店」。ヴィトン・シャネル・エルメス・ロレックスを中心に、査定無料・相談無料・手数料0円で丁寧にご案内します。",
    url: "https://anata-no-kanteishi.com",
    siteName: "あなたの鑑定士",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/img/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "あなたの鑑定士 関目店",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "あなたの鑑定士｜関目の買取専門店",
    description:
      "大阪市城東区成育の買取専門店「あなたの鑑定士 関目店」。ヴィトン・シャネル・エルメス・ロレックスを中心に、査定無料・相談無料・手数料0円で丁寧にご案内します。",
    images: ["/img/ogp.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSans.variable} ${notoSerif.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css"
        />
      </head>
      <body className="min-h-full scroll-smooth font-sans flex flex-col">
        {children}
        {GA_ID && <ClickTracker />}
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}