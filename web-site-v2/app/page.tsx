import Link from "next/link";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, siteJsonLd } from "@/lib/seo";
import { HOME_CARDS, SITE_DESCRIPTION, asset } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={siteJsonLd()} />
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero__img" src={asset("topimage.svg")} alt="教室の風景" />
        <div className="hero__overlay">
          <h1 className="hero__title">
            美しい字を書く喜びを知り
            <br />
            表現する楽しさを学ぶ
          </h1>
        </div>
      </section>

      <section className="container section">
        <ul className="card-grid">
          {HOME_CARDS.map((card) => {
            const inner = (
              <>
                <div className="card__image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(card.image)} alt={card.title} loading="lazy" />
                </div>
                <div className="card__body">
                  <h2 className="card__title">{card.title}</h2>
                  <p className="card__text">{card.description}</p>
                </div>
              </>
            );
            return (
              <li key={card.title} data-reveal>
                {card.external ? (
                  <a
                    href={card.href}
                    className="card"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {inner}
                  </a>
                ) : (
                  <Link href={card.href} className="card">
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
