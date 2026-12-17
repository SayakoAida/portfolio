// トップページの「What I Can Do」。大きな文字の下に、具体的にできることを小さく添えています。
// line は [文字, 斜体にするか] の組み合わせ。英語の書体の見せ方なので、日本語のページも英語のまま。
// detail はその下に小さく添える具体的な内容で、英語と日本語の両方を書きます（日本語はたたき台）。

export const services = [
  {
    line: [["Branding", false]],
    detail: { en: "Everything for your brand:\nlogos, guidelines and merchandise", ja: "ブランドにまつわるデザイン全般\nロゴ、ブランドガイドライン、グッズなど" },
  },
  {
    line: [["Campaigns", false]],
    detail: { en: "One idea, every format:\nconcepts, key visuals and art direction", ja: "ひとつのアイデアを、さまざまな形に\nコンセプト、キービジュアル、アートディレクション" },
  },
  {
    line: [["Print", false]],
    detail: { en: "Shine your brand:\nposters, catalogues and labels", ja: "ブランドの魅力を伝える印刷物\nポスター、カタログ、ラベルなど" },
  },
  {
    line: [["Web & Apps", false]],
    detail: { en: "Easy to use:\nwebsites, apps and prototypes", ja: "使いやすさを大切にしたデザイン\nウェブサイト、アプリ、プロトタイプ" },
  },
  {
    line: [["Marketing", false]],
    detail: { en: "Ready to share:\nsocial posts, ads and presentations", ja: "伝わる情報発信をサポート\nSNS投稿、広告、プレゼンテーション資料" },
  },
  {
    line: [["Retouching", false]],
    detail: { en: "Photos at their best:\ncolour, cleanup and compositing", ja: "写真の魅力を引き出す仕上げ\n色調補正、不要物の除去、合成など" },
  },
];

// 大きな名前の下に置く短い説明。改行（\n）の位置で行が分かれます。
export const servicesSummary = {
  en: "Logos, guidelines and key visuals\nPosters, web, social and retouching\nand everything creative around your brand",
  ja: "ロゴ・ガイドライン・キービジュアル\nポスター・ウェブ・SNS・レタッチ\nその他ブランド周りのクリエイティブ",
};

// 上に置く小さな一行
export const servicesCaption = "From print to digital.";

// 真ん中の小さな写真。木の椅子の写真。差しかえるときは public/images/home/what-i-can-do.webp を置きかえる（縦4:5）
export const servicesImage = "/images/home/what-i-can-do.webp";
