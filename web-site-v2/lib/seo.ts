import type { Metadata } from "next";
import {
  CLASSROOMS,
  FEES,
  INSTAGRAM_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  type Classroom,
} from "@/lib/site";

const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

/**
 * ページ別のメタ情報を組み立てる。
 * Next.js の metadata は openGraph などがページ側で丸ごと置き換わるため、
 * 各ページで同じ形を返せるようにここに集約している。
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  /** 空の場合はサイト名のみ（トップ用） */
  title?: string;
  description: string;
  /** 先頭・末尾スラッシュ付き（例: "/teacher/"） */
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ja_JP",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

const abs = (path: string) => `${SITE_URL}${path}`;

const classroomId = (c: Classroom) => abs(`/${c.slug}/#classroom`);

/** 教室1件分の LocalBusiness（学習教室） */
export function classroomJsonLd(c: Classroom, withContext = true) {
  return {
    ...(withContext ? { "@context": "https://schema.org" } : {}),
    "@type": ["LocalBusiness", "EducationalOrganization"],
    "@id": classroomId(c),
    name: `${SITE_NAME} ${c.name}`,
    description: c.summary,
    url: abs(`/${c.slug}/`),
    image: abs(`/${c.image}`),
    telephone: c.telIntl,
    priceRange: `¥${FEES[0].price.replace("円", "")}〜¥${FEES[FEES.length - 1].price.replace("円", "")}（月額）`,
    address: {
      "@type": "PostalAddress",
      addressCountry: "JP",
      addressRegion: "兵庫県",
      addressLocality: c.locality,
      streetAddress: c.street,
      ...(c.postalCode ? { postalCode: c.postalCode } : {}),
    },
    ...(c.hours
      ? {
          openingHoursSpecification: c.hours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days,
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
    parentOrganization: { "@id": abs("/#organization") },
  };
}

/** トップページ：組織・サイト・3教室をまとめて出力 */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": abs("/#organization"),
        name: SITE_NAME,
        url: abs("/"),
        description: SITE_DESCRIPTION,
        logo: abs("/og.png"),
        image: abs("/og.png"),
        sameAs: [INSTAGRAM_URL.split("?")[0]],
        subOrganization: CLASSROOMS.map((c) => ({ "@id": classroomId(c) })),
      },
      {
        "@type": "WebSite",
        "@id": abs("/#website"),
        url: abs("/"),
        name: SITE_NAME,
        inLanguage: "ja",
        publisher: { "@id": abs("/#organization") },
      },
      ...CLASSROOMS.map((c) => classroomJsonLd(c, false)),
    ],
  };
}
