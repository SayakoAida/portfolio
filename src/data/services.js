// トップページの「What I Can Do」。大きな文字の下に、具体的にできることを小さく添えています。
// line は [文字, 斜体にするか] の組み合わせ。英語の書体の見せ方なので、日本語のページも英語のまま。
// detail はその下に小さく添える具体的な内容で、英語と日本語の両方を書きます（日本語はたたき台）。

export const services = [
  {
    line: [["Brand", false], ["Identity", true]],
    detail: { en: "Positioning, identity systems, brand guidelines", ja: "ブランドの位置づけ、アイデンティティ、ガイドライン" },
  },
  {
    line: [["Art", true], ["Direction", false]],
    detail: { en: "Concepts, shot lists, on set direction", ja: "コンセプトづくり、ショットリスト、撮影現場のディレクション" },
  },
  {
    line: [["Photo", false], ["Retouching", true]],
    detail: { en: "Campaign comps, final retouching, image treatment", ja: "キャンペーンのカンプ、仕上げのレタッチ、画像の加工" },
  },
  {
    line: [["Print & Digital", true], ["Design", false]],
    detail: { en: "Posters, catalogues, lookbooks, labels, social, digital ads", ja: "ポスター、カタログ、ルックブック、ラベル、SNS、デジタル広告" },
  },
  {
    line: [["Typography &", false], ["Title Cards", true]],
    detail: { en: "Original typefaces and title cards for film", ja: "映画のためのオリジナル書体とタイトルカード" },
  },
  {
    line: [["UX & UI", true], ["Design", false]],
    detail: { en: "Heuristic reviews, site maps, prototypes, design systems", ja: "ヒューリスティック評価、サイト構成、プロトタイプ、デザインシステム" },
  },
];

// 一覧の下に置く小さな一行
export const servicesCaption = "From print to digital.";

// 真ん中の小さな写真。今はあたりの画像なので、差しかえるときは public/images/home/what-i-can-do.webp を置きかえる（縦3:4）
export const servicesImage = "/images/home/what-i-can-do.webp";
