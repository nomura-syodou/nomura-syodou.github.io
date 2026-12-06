import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { REASONS } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "選ばれる理由",
  description:
    "伊丹・尼崎・西宮に教室があり、自分のペースで通えます。その場でお手本を書いて見せる本格レッスンと、無料体験をご用意しています。",
  path: "/reason/",
});

export default function ReasonPage() {
  return (
    <>
      <PageHero title="選ばれる理由" />

      <div className="container section">
        <ol className="reason-list">
          {REASONS.map((r, i) => (
            <li className="reason" key={r.title} data-reveal>
              <span className="reason__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="reason__title">{r.title}</h2>
              {r.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
