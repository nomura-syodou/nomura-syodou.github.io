// 構造化データ（JSON-LD）。静的HTMLにそのまま書き出される。
export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // "<" をエスケープして </script> によるタグ脱出を防ぐ
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
