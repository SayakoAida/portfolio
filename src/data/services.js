// トップページの「What I Can Do」。参考画像に合わせて、説明文なしの文字だけの一覧にしています。
// 1行ずつ、[文字, 斜体にするか] の組み合わせで書きます。英語の書体の見せ方なので、日本語のページも英語のままです。

export const services = [
  [["Brand", false], ["Identity", true]],
  [["Art", true], ["Direction", false]],
  [["Photo", false], ["Retouching", true]],
  [["Print & Digital", true], ["Design", false]],
  [["Typography &", false], ["Title Cards", true]],
  [["UX & UI", true], ["Design", false]],
];

// 一覧の下に置く小さな一行
export const servicesCaption = "From print to digital.";

// 真ん中の小さな写真。今はあたりの画像なので、差しかえるときは public/images/home/what-i-can-do.webp を置きかえる（縦3:4）
export const servicesImage = "/images/home/what-i-can-do.webp";
