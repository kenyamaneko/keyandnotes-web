/** 製品を使う人の区分。 */
export type Audience = "business" | "player";

/** サイトで紹介する製品。 */
export interface Product {
  readonly id: "fretkarte" | "feltkarte" | "urahack" | "trirhythm" | "mimipi";
  readonly name: string;
  readonly user: string;
  readonly tagline: string;
  readonly description: string;
  readonly href: string;
}

export const products = {
  fretkarte: {
    id: "fretkarte",
    name: "FretKarte",
    user: "ギター・ベースの修理工房",
    tagline: "順番が近づくまで、楽器は持ち主の手元に。",
    description: "修理の受付から、順番待ち、見積もり、作業の記録、引き渡しまでを一つの画面で管理するシステムです。",
    href: "/fretkarte/",
  },
  feltkarte: {
    id: "feltkarte",
    name: "FeltKarte",
    user: "ピアノ調律師",
    tagline: "訪問の記録から、次の調律の日時まで。",
    description: "次の調律が近いお客様が分かり、案内を送ると、お客様が希望の日時を選べるアプリです。",
    href: "/feltkarte/",
  },
  urahack: {
    id: "urahack",
    name: "Urahack",
    user: "楽器を演奏する人",
    tagline: "裏拍を感じるためのメトロノーム。",
    description:
      "表拍と裏拍の両方を聴くところから始め、表拍の音を少しずつ弱めていく。裏拍だけが鳴る状態まで、段階を踏んで練習できます。",
    href: "/urahack/",
  },
  trirhythm: {
    id: "trirhythm",
    name: "Trirhythm",
    user: "楽器を演奏する人",
    tagline: "3連を、正確につかむ。",
    description:
      "片手で拍を均等に刻み、もう片方の手で3連を刻む。画面を両手でタップして、ズレを点数で確かめるリズム練習アプリです。",
    href: "/trirhythm/",
  },
  mimipi: {
    id: "mimipi",
    name: "みみピ",
    user: "耳コピを練習する人",
    tagline: "複雑なコード進行を、鍵盤で耳コピする。",
    description: "J-POP・アニソン・現代ポップスのコード進行を聴いて、聞こえた音を画面の鍵盤で答えるアプリです。",
    href: "/mimipi/",
  },
} as const satisfies Record<string, Product>;

/** 製品を使う人の区分ごとの、製品を並べるページ。 */
export const productGroups = [
  { audience: "business", label: "工房や調律師の方向け", href: "/products/" },
  { audience: "player", label: "楽器を演奏する方向け", href: "/products/player/" },
] as const satisfies readonly { audience: Audience; label: string; href: string }[];

/** 製品を使う人の区分ごとの製品。紹介する順に並べる。 */
export const productsByAudience: Readonly<Record<Audience, readonly Product[]>> = {
  business: [products.fretkarte, products.feltkarte],
  player: [products.urahack, products.trirhythm, products.mimipi],
};
