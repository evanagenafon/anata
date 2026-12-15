// LINEヤフー広告（ディスプレイ広告）のコンバージョン測定。
// どちらもタグとしてページに書き出される値で、秘密ではない。
// 広告管理ツール → ツール → コンバージョン測定 → 各設定の「タグ」→「詳細」で確かめられる

// アカウントごとに 1 つの ID（電話・LINE で共通）
export const YJ_CONV_IO = "QwD91VqGJA9LENyHI6cUQw..";

// コンバージョン設定ごとのラベル。キーは ClickTracker が GA4 に送るイベント名にそろえる
export const YJ_CONV_LABELS: Partial<Record<string, string>> = {
  tel_click: "R8MC54V4TPG1CLFHEX1399802", // 電話タップ
  line_click: "ES63TN0HDGJ8K5FK6H1399821", // LINEタップ
};

// サイトジェネラルタグ（全ページに置く）。広告から来た人の目印（yclid）を保存し、
// あとでタップしたときに、どの広告から来た人かを結びつける
export const YJ_SITE_GENERAL_TAG = `window.yjDataLayer=window.yjDataLayer||[];function ytag(){yjDataLayer.push(arguments);}ytag({"type":"ycl_cookie","config":{"ycl_use_non_cookie_storage":true}});`;
