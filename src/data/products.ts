export const products = {
  urahack: {
    id: "urahack",
    name: "Urahack",
    tagline: "裏拍を感じるためのメトロノーム。",
    description:
      "表拍と裏拍の両方を聴くところから始め、表拍の音を少しずつ弱めていく。裏拍だけが鳴る状態まで、段階を踏んで練習できます。",
    artClass: "",
    artDivider: false,
    href: "/urahack/",
  },
  mimipi: {
    id: "mimipi",
    name: "mimipi",
    tagline: "曲のメロディやコード進行を、耳で追う。",
    description:
      "音と音の間隔や、和音がどう移り変わるかに耳を傾ける。相対音感を使った耳コピを練習するアプリです。",
    artClass: "bg-pink",
    artDivider: true,
    href: "/mimipi/",
  },
} as const;
