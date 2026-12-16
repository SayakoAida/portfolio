// Auth0 ケーススタディの文章と画像（Framer のページと同じ内容）
// 日本語版で日本語にするのは本文の文章（background と body）だけです。
// 見出しやラベルは en だけ書けば、日本語版にも英語のまま表示されます。日本語訳はたたき台です。

export default {
  slug: "auth0",
  path: "/works/auth0-illustration",
  hero: "OTqYU7r8d2PQ2LNlQbbEwYvzFgE.webp",
  heroMobile: "OTqYU7r8d2PQ2LNlQbbEwYvzFgE.webp",
  infoImage: "svuUnvXZZAl9dUWIQrxMnDr3M.webp",

  title: "Auth0",
  type: { en: ["Digital Illustration"] },
  year: "2021",
  location: { en: "Toronto, CA" },
  background: {
    en: "Auth0 is a leading identity platform that simplifies authentication and authorization for development teams. I designed custom digital assets for the Auth0 Design Blog, following the brand guidelines, to help clarify technical concepts and increase engagement. The goal was to create light, approachable imagery that introduced each speaker's message through a playful lens, making the brand feel more relatable to a wider audience.",
    ja: "Auth0 は、開発チームの認証と認可をシンプルにする、代表的なアイデンティティプラットフォームです。ブランドガイドラインに沿って Auth0 デザインブログのためのオリジナルのデジタル素材をデザインし、技術的な内容をわかりやすくして、読まれるきっかけをつくりました。目標は、軽やかで親しみやすい絵で各スピーカーのメッセージを遊び心のある形で紹介し、より多くの人にブランドを身近に感じてもらうことでした。",
  },
  contribution: { en: ["Custom Illustrations", "Digital Content for Medium"] },
  team: { en: ["Client: Auth0 team", "Illustration: Sayako Aida"] },

  sections: [
    { type: "wide", media: "ouTKmRIXDRLQtJodDkdl5eJHFr0.webp" },
    {
      type: "imageCopy",
      side: "left",
      image: "bSHjxboodJ565qr6qlelUjvoO1o.webp",
      blocks: [
        {
          heading: { en: "Research & Direction" },
          muted: true, // Framer では灰色の本文
          body: {
            en: "The direction was built on a geometric foundation, using everyday motifs as metaphors for technical ideas. Gradients and soft layering added a sense of lightness, keeping the illustrations approachable rather than purely technical.",
            ja: "幾何学的な形を土台にし、身近なモチーフを技術的な考え方のたとえとして使う方向性にしました。グラデーションとやわらかな重なりで軽さを加え、技術一辺倒ではない、親しみやすいイラストにしました。",
          },
        },
        {
          heading: { en: "Design & Rationale" },
          body: {
            en: "Using drafts summarizing each blog's main ideas, I created line drawings to visualize the content, then finalized the direction before adding colour to complete the illustrations.",
            ja: "各ブログの要点をまとめた下書きをもとに、内容を形にする線画を描き、方向性を決めてから色を加えてイラストを仕上げました。",
          },
        },
      ],
    },
    { type: "wide", media: "zYm0Ys9rXMCpJ7hLoEsm0EpgVkQ.webp" },
    { type: "wide", media: "mF55qKv8eGgQeaVUx2ST5ds808.webp" },
    { type: "wide", media: "No7PXj6ewdKU6FjJrse11lF5n8.webp" },
    {
      type: "imageCopy",
      side: "right",
      image: "xoP6vQHhIwc8A4cdZA7lf3I2PQ.webp",
      blocks: [
        {
          heading: { en: "Results & Metrics" },
          body: {
            en: "Contributed to supporting the Auth0 Design Blog with a consistent, approachable visual identity, turning technical speaker content into imagery that felt light and human rather than purely corporate.",
            ja: "一貫した親しみやすいビジュアルで Auth0 デザインブログを支え、スピーカーの技術的な内容を、堅い企業らしさではなく軽やかで人間味のある絵にしました。",
          },
        },
      ],
    },
    { type: "wide", media: "DrUk9SR7JoRV4XMASAKPrdMZowk.webp" },
    { type: "wide", media: "wuctyhVmcebku9YgHytALtHrk.webp" },
  ],

  previous: "nobis",
  next: "vvm",
};
