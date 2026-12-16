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
    ja: "マーケティングチームから、Fan Ink の新しいアクセサリーライン「Facewear」を紹介し広めるための B2B セールスカタログの依頼がありました。小売店に向けて商品を発表し売り込むためのツールです。新鮮で印象に残るビジュアルにしながら、Fan Ink らしさとのつながりを保つことが目標でした。",
  },
  contribution: { en: ["Art Direction", "Story Development", "Production Management", "Styling Support", "Logo Creation", "Marketing Collateral"] },
  team: { en: ["CD: William Waterman", "Manager: Matthew Pun", "AD & Design: Sayako Aida", "Photographer: James Mui", "Hair & Makeup: Ryan Brennan", "Model: Sadie Kim, Eric C, Ethan B"] },

  sections: [
    { type: "wide", media: { video: "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4" } },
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
            ja: "方向性は、商品のいちばんの特徴を伝えることに置きました。2通りに使えることと、スタジアムからストリートへと文化的に広がったことです。ロゴでは、太いブロック体の「FACE」と流れるような筆記体の「WEAR」を重ねてこの2通りの使い方を表し、布を顔まで引き上げる動きそのものを表現しました。",
          },
        },
        {
          heading: { en: "Design & Rationale" },
          body: {
            en: "Designed a grid layout to show product details, paired with open spaces for full-body imagery. To help buyers understand the product, photography is categorized by: bust-up shots show different styling options, full-body shots demonstrate complete outfits, and group shots capture the brand's mood. I used gray backgrounds consistently across all pages to ensure the bright product colours stand out.",
            ja: "商品の細部を見せるグリッドのレイアウトに、全身の写真を見せる余白を組み合わせてデザインしました。バイヤーが商品を理解しやすいよう、写真を役割で分けました。バストアップでスタイリングの違いを、全身でコーディネート全体を、グループショットでブランドの雰囲気を見せています。商品の明るい色が引き立つよう、すべてのページで背景をグレーにそろえました。",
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
            ja: "すっきりしたレイアウトと全身の写真のバランスをとったことで、カタログは B2B の場で役立つツールになりました。このビジュアルの枠組みは、小売店への提案や取引先へのプレゼンで営業チームを直接支えました。",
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
