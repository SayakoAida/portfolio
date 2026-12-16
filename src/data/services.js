// トップページの「What I Can Do」。大きな文字の下に、具体的にできることを小さく添えています。
// line は [文字, 斜体にするか] の組み合わせ。英語の書体の見せ方なので、日本語のページも英語のまま。
// detail はその下に小さく添える具体的な内容で、英語と日本語の両方を書きます（日本語はたたき台）。

export const services = [
  {
    line: [["Branding", false]],
    detail: { en: "Everything for your brand: logos, guidelines and merchandise", ja: "ブランドのすべてを：ロゴ、ガイドライン、グッズ" },
  },
  {
    line: [["Campaigns", true]],
    detail: { en: "One idea, every format: concepts, key visuals and art direction", ja: "ひとつのアイデアを、あらゆる形に：コンセプト、キービジュアル、アートディレクション" },
  },
  {
    line: [["Print", false]],
    detail: { en: "Made to be held: posters, catalogues and labels", ja: "手に取ってもらうために：ポスター、カタログ、ラベル" },
  },
  {
    line: [["Web &", false], ["Apps", true]],
    detail: { en: "Easy to use, easy to love: websites, apps and prototypes", ja: "使いやすく、愛されるものに：ウェブサイト、アプリ、プロトタイプ" },
  },
  {
    line: [["Marketing", true], ["Design", false]],
    detail: { en: "Ready to share: social posts, ads and presentations", ja: "すぐにシェアできる形に：SNS の投稿、広告、プレゼン資料" },
  },
  {
    line: [["Photo", false], ["Retouching", true]],
    detail: { en: "Photos at their best: colour, cleanup and compositing", ja: "写真をいちばんよい状態に：色の調整、不要なものの除去、合成" },
  },
];

// 一覧の下に置く小さな一行
export const servicesCaption = "From print to digital.";

// 真ん中の小さな写真。木の椅子の写真。差しかえるときは public/images/home/what-i-can-do.webp を置きかえる（縦4:5）
export const servicesImage = "/images/home/what-i-can-do.webp";
