// 静的書き出し（SSG）設定。ビルド結果は out/ に出力されます。
// サブディレクトリに公開する場合は NEXT_PUBLIC_BASE_PATH=/nomura のように指定してビルドします。
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // /teacher/ → out/teacher/index.html になり、レンタルサーバーでも .html なしで開けます
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
