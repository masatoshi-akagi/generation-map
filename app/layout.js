export const metadata = {
  title: "世代体験マップ",
  description: "生年を入力するだけで、人生ステージ×時代イベント×流行×音楽×漫画アニメを一覧できるツール",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
