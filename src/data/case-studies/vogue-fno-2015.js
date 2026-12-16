// Vogue FNO 2015 ケーススタディの文章と画像（Framer のページと同じ内容）
// 日本語版で日本語にするのは本文の文章（background と body）だけです。
// 見出しやラベルは en だけ書けば、日本語版にも英語のまま表示されます。日本語訳はたたき台です。

export default {
  slug: "vogue-fno-2015",
  path: "/works/vogue-fno-2015",
  hero: "Vq6si4gIaxrncxEVcV5Jlt1SNw.webp",
  heroMobile: "cabsdgimNT0c5U7BwOMov8lhmtI.webp",
  infoImage: "FxiXyBxR8fcfDl7rSEHTcwy4.webp",

  title: "Vogue FNO 2015",
  type: { en: ["Event Poster Design", "Marketing Collateral"] },
  year: "2015",
  location: { en: "Tokyo, JP" },
  background: {
    en: "The client needed a campaign poster and marketing collateral for Vogue Fashion Night Out 2015 at Laforet Harajuku, focusing on that year's main live DJ event. My proposal was selected from the studio submission, allowing me to work as the principal designer and bring this concept to life.",
    ja: "ラフォーレ原宿で開催された「Vogue Fashion’s Night Out 2015」のキャンペーンポスターと販促ツールのデザインを担当しました。その年のメインイベントであるライブDJを中心に企画を展開。スタジオから提出した複数の案の中から私の提案が採用され、メインデザイナーとしてコンセプトからデザイン制作までを手がけました。",
  },
  contribution: { en: ["Concept Development", "Full Mockup Design", "Art Direction Support", "Production Oversight", "Marketing Collateral"] },
  team: { en: ["Studio: LAMRON", "CD: Naoto Kimura", "Principal Designer: Sayako Aida", "Photographer: Tomohiko Tagawa", "Hair & Make: YUUK (W)"] },

  sections: [
    { type: "wide", media: "Moi6mk954skfOYzV7YJagm8LdIc.webp" },
    { type: "wide", media: "ZWCr4zJ8x67XBD2KUWPpwxq0.webp" },
    {
      type: "imageCopy",
      side: "left",
      image: "XvUpdMrkVuKJXvMnHQPl0243WOU.webp",
      blocks: [
        {
          heading: { en: "Research & Direction" },
          muted: true, // Framer では灰色の本文
          body: {
            en: "The direction focused on the \"present and future,\" since fashion shows current trends while hinting at what is ahead. Because the event centered on a DJ performance, we used the modern practice of DJs using CDs instead of vinyl records to represent \"now,\" paired with a futuristic, otherworldly look.",
            ja: "ファッションは、その時代のトレンドを映し出すと同時に、これからの時代を予感させるものでもあります。そこで、デザインの方向性を「現在と未来」に定めました。\n\nイベントのメインであるDJパフォーマンスに着目し、当時のDJシーンを象徴するCDをモチーフに「現在」を表現。そこに未来的で、どこか非現実的な雰囲気を組み合わせました。",
          },
        },
        {
          heading: { en: "Design & Rationale" },
          body: {
            en: "Designed a visual featuring a model wearing glasses made from CDs to represent modern DJ culture. To add the futuristic element, we decided to paint the model's skin pink to make her look less human. I created a detailed photo composition in Photoshop to present this final image clearly to the client.",
            ja: "当時のDJカルチャーを表現するため、CDを使ったメガネをかけたモデルのビジュアルを制作しました。さらに、未来的な印象を加えるため、モデルの肌をピンクに加工し、人間らしさをあえて抑えた表現に仕上げました。完成形をクライアントに具体的にイメージしてもらえるよう、Photoshopで細部まで作り込んだ合成カンプを制作しました。",
          },
        },
      ],
    },
    { type: "pair", images: ["99JC5HZ2KBg0K39ZWIKpXALPQk.webp", "5F5XfCP65BbkbvtAxoOC8Xx2PAA.webp"] },
    { type: "label", text: { en: "Mood Board with Design Process" } },
    {
      type: "imageCopy",
      side: "right",
      image: "v9TCqr8138Ml4edqmjztnz0G83c.webp",
      blocks: [
        {
          heading: { en: "Results & Metrics" },
          body: {
            en: "As the principal designer, I was responsible for the concept development, all of the graphics, art direction support, and the final Photoshop composition. Then used this visual to scale the design across the venue and marketing collateral.",
            ja: "コンセプトの立案から、すべてのグラフィック制作、アートディレクションのサポート、Photoshopでの最終合成、外部のクリエイターとの連携までを担当しました。さらに、このビジュアルを軸に、会場装飾から販促ツールまで、デザイン全体へと展開しました。",
          },
        },
      ],
    },
    { type: "pair", images: ["OUsgPj8CLwBlld4CB8jvCJmF6c.webp", "EuBEYM3p5z5rnpCejpWztKKXDU.webp"] },
  ],

  previous: "vogue-fno-2016",
  next: "rituale",
};
