// サイト全体の文言・データ。既存サイトの内容をそのまま移しています。

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** public/ 配下のファイルへのパス（basePath 対応） */
export const asset = (file: string) => `${BASE_PATH}/${file}`;

export const SITE_NAME = "野村書道教室";

/** 公開URL（末尾スラッシュなし）。sitemap・canonical・構造化データで使用 */
export const SITE_URL = "https://nomura-shodo.jp";

export const SITE_DESCRIPTION =
  "地域で30年の実績。兵庫県 伊丹・尼崎・西宮の書道教室です";

export const NAV = [
  { href: "/", label: "ホーム" },
  { href: "/teacher/", label: "講師紹介" },
  { href: "/reason/", label: "選ばれる理由" },
  { href: "/guidance/", label: "受講案内" },
  { href: "/lecture/", label: "教室紹介" },
];

export const INSTAGRAM_URL = "https://www.instagram.com/nomura_syodou/?hl=ja";

export const HIUN_URL = "https://hiun.jp/";

export const HOME_CARDS = [
  {
    title: "講師紹介",
    description: "指導する講師について紹介します",
    image: "teacher_stand.png",
    href: "/teacher/",
    external: false,
  },
  {
    title: "選ばれる理由",
    description: "当教室が選ばれる理由があります",
    image: "brushs.jpg",
    href: "/reason/",
    external: false,
  },
  {
    title: "受講案内",
    description: "受講の流れについて案内します",
    image: "reason.jpg",
    href: "/guidance/",
    external: false,
  },
  {
    title: "教室紹介",
    description: "開校日や所在についての紹介です",
    image: "school_noma_inside.png",
    href: "/lecture/",
    external: false,
  },
  {
    title: "公式インスタグラム",
    description: "講師や受講生の作品を公開しています",
    image: "dragon.JPG",
    href: INSTAGRAM_URL,
    external: true,
  },
];

export const REASONS = [
  {
    title: "自分のペースで無理なく通える",
    body: [
      "当教室は伊丹市・尼崎市・西宮市にそれぞれ教室を持ち、平日・土曜にレッスンを行っております。",
      "1回のレッスン時間などはとくに設けておらず、開講時間内であれば、誰でもレッスンを受けることが可能です。忙しくて決まった時間に通うことができない方も、自分のペースで無理なく通うことができる環境となっております。",
    ],
  },
  {
    title: "実際に手本を見せる本格レッスン",
    body: [
      "手本のコピーだけ見ても、運筆（筆の動き）や書き順などはわかりません。",
      "コピーを渡す教室が増えてきた中で、当教室は30年以上変わらず、生徒一人ひとりにその場でお手本を書いて見せています。見本代はかかりませんので、じっくりと見て学び取ることができます。",
    ],
  },
  {
    title: "無料体験で自分のレベルを知ることができる",
    body: [
      "当教室ははじめて書道に挑戦される方や、教室の雰囲気を知っておきたい方のために、無料の体験レッスンをご用意しております。",
      "実際に書いてみることで自分のレベルやどんな指導が必要なのかを知り、継続して受講することで上達を目指しましょう。",
    ],
  },
];

export const FEES = [
  { label: "幼・小・中学", price: "5,000円" },
  { label: "高校", price: "5,600円" },
  { label: "一般", price: "6,600円" },
];

export type Classroom = {
  slug: string;
  name: string;
  address: string;
  tel: string;
  /** 開講日・時間の行（改行は \n） */
  schedule: { label: string; value: string }[];
  /** 構造化データ用：市区町村 */
  locality: string;
  /** 構造化データ用：番地以降 */
  street: string;
  /** 構造化データ用：郵便番号（判明しているもののみ） */
  postalCode?: string;
  /** 構造化データ用：国際形式の電話番号 */
  telIntl: string;
  /** 構造化データ用：曜日と時間帯（第2・第4など繰り返し条件は表現できないため省略） */
  hours?: { days: string[]; opens: string; closes: string }[];
  /** ページの説明文（meta description） */
  summary: string;
  image: string;
  imageAlt: string;
  mapSrc: string;
};

export const CLASSROOMS: Classroom[] = [
  {
    slug: "lecture",
    name: "伊丹野間教室",
    address: "伊丹市野間1丁目5-23 カトレアマンション101号",
    tel: "090-5647-6747",
    schedule: [
      {
        label: "開講日時",
        value: "水曜 14:00〜20:00\n土曜 10:00〜12:00、14:00〜20:00",
      },
    ],
    locality: "伊丹市",
    street: "野間1丁目5-23 カトレアマンション101号",
    postalCode: "664-0873",
    telIntl: "+81-90-5647-6747",
    hours: [
      { days: ["Wednesday"], opens: "14:00", closes: "20:00" },
      { days: ["Saturday"], opens: "10:00", closes: "12:00" },
      { days: ["Saturday"], opens: "14:00", closes: "20:00" },
    ],
    summary:
      "野村書道教室 伊丹野間教室の住所、電話番号、開講日時、地図です。水曜 14:00〜20:00、土曜 10:00〜12:00・14:00〜20:00。",
    image: "school_noma_outside.jpg",
    imageAlt: "伊丹野間教室外観",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6555.074595057559!2d135.3971123!3d34.76724679999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000f1bc61f2fb41%3A0xc0f35c9efae2c4d!2z44CSNjY0LTA4NzMg5YW15bqr55yM5LyK5Li55biC6YeO6ZaT77yR5LiB55uu77yV4oiS77yS77yTIOOCq-ODiOODrOOCouODnuODs-OCt-ODp-ODsw!5e0!3m2!1sja!2sjp!4v1737501420236!5m2!1sja!2sjp",
  },
  {
    slug: "tsukaguchi",
    name: "東塚口教室",
    address: "尼崎市東塚口町1丁目13-22",
    tel: "06-6429-4288",
    schedule: [
      { label: "開講日", value: "月曜・木曜・金曜" },
      { label: "時間", value: "14:00〜19:00" },
    ],
    locality: "尼崎市",
    street: "東塚口町1丁目13-22",
    telIntl: "+81-6-6429-4288",
    hours: [
      { days: ["Monday", "Thursday", "Friday"], opens: "14:00", closes: "19:00" },
    ],
    summary:
      "野村書道教室 東塚口教室の住所、電話番号、開講日時、地図です。月曜・木曜・金曜 14:00〜19:00。",
    image: "school_tsuka_outside.jpeg",
    imageAlt: "東塚口教室外観",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3278.193829335534!2d135.4214858756027!3d34.75070987290194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000efdbd50125ad%3A0xff58dd10ac0e20b8!2z6YeO5p2R5pu46YGT5pWZ5a6k77yI5p2x5aGa5Y-j5pWZ5a6k77yJ!5e0!3m2!1sja!2sjp!4v1705814982414!5m2!1sja!2sjp",
  },
  {
    slug: "nishikita",
    name: "西宮北口教室",
    address: "西宮市甲風園1丁目7-8",
    tel: "090-5647-6747",
    schedule: [
      { label: "開講日", value: "第２・第４金曜" },
      { label: "時間", value: "10:00〜12:00" },
    ],
    locality: "西宮市",
    street: "甲風園1丁目7-8",
    telIntl: "+81-90-5647-6747",
    summary:
      "野村書道教室 西宮北口教室の住所、電話番号、開講日時、地図です。第２・第４金曜 10:00〜12:00。",
    image: "school_nishikita_outside.png",
    imageAlt: "西宮北口教室外観",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13113.286586965773!2d135.34569571553658!3d34.74748956825031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000f2389c72db37%3A0xf57a2ab6934283ba!2z55Sy6aKo55S76IuR!5e0!3m2!1sja!2sjp!4v1706416510520!5m2!1sja!2sjp",
  },
];
