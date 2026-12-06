import Link from "next/link";
import PageHero from "@/components/PageHero";
import { CLASSROOMS, asset, type Classroom } from "@/lib/site";

export default function ClassroomView({ room }: { room: Classroom }) {
  return (
    <>
      <PageHero title="教室紹介" />

      <div className="container">
        <nav className="tabs" aria-label="教室の切り替え">
          {CLASSROOMS.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/`}
              className="tabs__item"
              aria-current={c.slug === room.slug ? "page" : undefined}
            >
              {c.name}
            </Link>
          ))}
        </nav>

        <div className="room" data-reveal>
          <div className="room__info">
            <h2 className="room__name">{room.name}</h2>
            <dl className="info-list">
              <div className="info-list__row">
                <dt>住所</dt>
                <dd>{room.address}</dd>
              </div>
              <div className="info-list__row">
                <dt>電話番号</dt>
                <dd>
                  <a href={`tel:${room.tel.replace(/-/g, "")}`}>{room.tel}</a>
                </dd>
              </div>
              {room.schedule.map((row) => (
                <div className="info-list__row" key={row.label}>
                  <dt>{row.label}</dt>
                  <dd className="pre-line">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="room__photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(room.image)} alt={room.imageAlt} />
          </figure>
        </div>

        <div className="map" data-reveal>
          <iframe
            title={`${room.name}の地図`}
            src={room.mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </>
  );
}
