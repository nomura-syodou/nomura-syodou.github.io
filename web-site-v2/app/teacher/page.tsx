import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { HIUN_URL, asset } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "講師紹介",
  description:
    "野村書道教室の講師紹介。尼崎で30年以上の指導経験を持つ講師が、字を書くリズムや個性を伸ばし、表現する楽しさをお伝えします。",
  path: "/teacher/",
});

export default function TeacherPage() {
  return (
    <>
      <PageHero title="講師紹介" />

      <div className="container section">
        <h2 className="teacher__name">飛雲会　野村 龍岱</h2>

        <div className="teacher" data-reveal>
          <figure className="teacher__photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("teacher_write.png")} alt="筆を持つ講師" />
          </figure>
          <div className="teacher__text">
            <h3 className="teacher__catch">表現する楽しさを伝える「書」の伝道師</h3>
            <p>
              指導を担当するのは、飛雲会に所属し、尼崎で30年以上の指導経験を持つ講師です。
            </p>
            <p>
              ただ単にキレイな字を書くのではなく、字を書くリズムや個性を伸ばし、表現することの楽しさをお伝えいたします。はじめての方もお気軽にお越しください。
            </p>
          </div>
        </div>

        <aside className="affiliation" data-reveal>
          <h3 className="affiliation__title">所属</h3>
          <p>
            神戸の書道団体「
            <a href={HIUN_URL} target="_blank" rel="noopener noreferrer">
              飛雲会
            </a>
            」に所属しています。飛雲会は、漢字古典の研究を大切にする書道団体です。当教室の競書も、飛雲会の月刊競書誌「飛雲」です。
          </p>
        </aside>
      </div>
    </>
  );
}
