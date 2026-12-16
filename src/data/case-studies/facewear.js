// Facewear [Fan Ink] ケーススタディの文章と画像（Framer のページと同じ内容）
// 日本語版で日本語にするのは本文の文章（background と body）だけです。
// 見出しやラベルは en だけ書けば、日本語版にも英語のまま表示されます。日本語訳はたたき台です。

export default {
  slug: "facewear",
  path: "/works/fanink-facewear",
  hero: "iYVomYoea469r3Wc2ntJcKnN6IE.webp",
  heroMobile: "iUy5CFpMH5SEmtohrTWOXvd9I.webp",
  infoImage: "UkXuD8AfNeLtqWlpNoiwxFkPE.webp",

  title: "Facewear [Fan Ink]",
  type: { en: ["New Collection Line", "Catalog Production", "Marketing Collateral"] },
  year: "2023",
  location: { en: "Toronto, CA" },
  background: {
    en: "The marketing team required a B2B sales catalogue to introduce and promote \"Facewear,\" a new accessory line from Fan Ink. The project served as a tool to launch and market the products to retailers. The goal was to create a fresh and distinct visual impression while ensuring the identity remained cohesive and tied to Fan Ink.",
    ja: "マーケティングチームから、Fan Inkの新しいライン「Facewear」を小売店に紹介・販売するためのBtoB向けカタログ制作を依頼されました。新しいラインとして新鮮さや独自性を出しながらも、Fan Inkの精神も受け継いだビジュアルに仕上げることを目指しました。",
  },
  contribution: { en: ["Art Direction", "Story Development", "Production Management", "Styling Support", "Logo Creation", "Marketing Collateral"] },
  team: { en: ["CD: William Waterman", "Manager: Matthew Pun", "AD & Design: Sayako Aida", "Photographer: James Mui", "Hair & Makeup: Ryan Brennan", "Model: Sadie Kim, Eric C, Ethan B"] },

  sections: [
    { type: "wide", media: { video: "https://framerusercontent.com/assets/AE6HjKNrNDDfeTJy1LnqegSSO8.mp4" } },
    {
      type: "imageCopy",
      side: "left",
      image: "OvDbuNQXPRoTbKvCZQ5ty5JsGx4.webp",
      blocks: [
        {
          heading: { en: "Research & Direction" },
          muted: true, // Framer では灰色の本文
          body: {
            en: "The direction focused on communicating the product’s main feature: its dual functionality and its cultural shift from the stadium to the street. For the logo, I illustrated this two-way use by overlapping a heavy block font (\"FACE\") with a flowing script (\"WEAR\"), directly representing the physical action of pulling the fabric over the face.",
            ja: "商品の特徴である、顔を覆うフェイスカバーとネックウォーマーの2通りの使い方を表現の軸にしました。また、サッカーの試合会場で使うアイテムから、普段のファッションにも取り入れられるアイテムへと広がるイメージを目指しました。\n\nロゴは、太く力強い「FACE」と、柔らかな筆記体の「WEAR」を重ねてデザイン。顔に柔らかい布を被せたイメージを、2つの書体の組み合わせで表現しました。",
          },
        },
        {
          heading: { en: "Design & Rationale" },
          body: {
            en: "Designed a grid layout to show product details, paired with open spaces for full-body imagery. To help buyers understand the product, photography is categorized by: bust-up shots show different styling options, full-body shots demonstrate complete outfits, and group shots capture the brand's mood. I used gray backgrounds consistently across all pages to ensure the bright product colours stand out.",
            ja: "商品情報を整理して見せるグリッドレイアウトをベースに、全身写真を大きく配置できる余白を設けました。バイヤーが商品の特徴や着用イメージを把握しやすいよう、写真は用途に応じて構成。上半身の写真ではさまざまな着用アレンジを、全身写真ではコーディネート全体を、グループ写真ではブランドの雰囲気を伝えています。\n\nまた、全ページの背景をグレーで統一し、商品の鮮やかな色が引き立つようにしました。",
          },
        },
      ],
    },
    { type: "wide", media: "P0e2LuBR4XVryUGxpWanvkUEzyM.webp" },
    {
      type: "imageCopy",
      side: "right",
      image: "RUCcY60nwxKlVxRj8woLLuggNs.webp",
      blocks: [
        {
          heading: { en: "Results & Metrics" },
          body: {
            en: "The catalogue was a functional tool for B2B purposes by balancing clean layouts with full-body photography. The visual framework directly supported the sales team during retail pitches and supplier presentations.",
            ja: "すっきりとしたレイアウトと全身写真を組み合わせ、商品の情報と着用イメージの両方が伝わるカタログに仕上げました。小売店への提案や取引先へのプレゼンテーションなど、営業チームが商談の場で活用できるツールとして制作しました。",
          },
        },
      ],
    },
    { type: "wide", media: "8OjaIylnlTu4Al5vvS8LUWZkS3E.webp" },
    { type: "wide", media: "UBu1skR8PX7Vw66RKIrGsWuPELI.webp" },
  ],

  previous: "future-nostalgia",
  next: "marina-rave",
};
