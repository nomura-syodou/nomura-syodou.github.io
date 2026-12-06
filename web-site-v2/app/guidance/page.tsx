import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { FEES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "受講案内",
  description:
    "毛筆・硬筆どちらも可能な個別指導。月謝は幼・小・中学5,000円、高校5,600円、一般6,600円（月4回）。無料体験をご用意しています。",
  path: "/guidance/",
});

export default function GuidancePage() {
  return (
    <>
      <PageHero title="受講案内" />

      <div className="container section two-col">
        <section className="panel" data-reveal>
          <h2 className="panel__title">毛筆・硬筆どちらも可能な個別指導</h2>
          <p>
            当教室では毛筆の他に、細字やペン字といった硬筆の指導も行っております。
          </p>
          <p>
            子供の内からキレイな字を身につけさせたい、仕事での印象アップにつなげたいという方におすすめです。レッスンはすべて個別指導で、実際に講師が手本を書いて見せながら進めます。
          </p>
        </section>

        <section className="panel" data-reveal>
          <h2 className="panel__title">月謝</h2>
          <p>まずは無料体験から、お気軽にお越しください！</p>
          <table className="fee-table">
            <thead>
              <tr>
                {FEES.map((f) => (
                  <th key={f.label} scope="col">
                    {f.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {FEES.map((f) => (
                  <td key={f.label}>{f.price}</td>
                ))}
              </tr>
            </tbody>
          </table>
          <p className="note">※おけいこは月4回です。</p>
        </section>
      </div>
    </>
  );
}
