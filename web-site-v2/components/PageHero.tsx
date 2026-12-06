import Link from "next/link";

// 下層ページ共通の見出し帯 + ホームへ戻るボタン（以前のデザインを踏襲）
export default function PageHero({ title }: { title: string }) {
  return (
    <>
      <section className="page-hero">
        <h1 className="page-hero__title">{title}</h1>
      </section>

      <Link href="/" className="home-fab" aria-label="ホームへ戻る">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      </Link>
    </>
  );
}
