// Vogue FNO 2016 ケーススタディの文章と画像（Framer のページと同じ内容）
// 日本語版で日本語にするのは本文の文章（background と body）だけです。
// 見出しやラベルは en だけ書けば、日本語版にも英語のまま表示されます。日本語訳はたたき台です。

export default {
  slug: "vogue-fno-2016",
  path: "/works/vogue-fno-2016",
  hero: "rME1CwuRub4QJFoxWFbZmFQ8S2Q.webp",
  heroMobile: "8RHPqPQRH3PtEuGD2Xc0g8iZDQ.webp",
  infoImage: "SezNBXjDTCeWXwBaIaJ6SaGofJE.webp",

  title: "Vogue FNO 2016",
  type: { en: ["Event Poster Design", "Marketing Collateral"] },
  year: "2016",
  location: { en: "Tokyo, JP" },
  background: {
    en: "The client needed a campaign poster and marketing collateral for Vogue Fashion Night Out 2016 at Laforet Harajuku. The project focused on that year’s main fashion show. My proposal was selected from the studio submission, allowing me to work as the principal designer and bring this concept to life.",
    ja: "ラフォーレ原宿で開催された「Vogue Fashion’s Night Out 2016」のキャンペーンポスターと販促ツールを制作しました。その年のメインイベントであるファッションショーを軸に企画を展開。スタジオから提出した複数の案の中から私の提案が採用され、メインデザイナーとしてコンセプトからデザイン制作までを担当しました。",
  },
  contribution: { en: ["Concept Development", "Full Mockup Design", "Art Direction Support", "Production Oversight", "Marketing Collateral"] },
  team: { en: ["Studio: LAMRON", "CD: Naoto Kimura", "Principal Designer: Sayako Aida", "Photographer: Tomohiko Tagawa", "Hair & Make: YUUK (W)"] },

  sections: [
    { type: "pair", images: ["TOu9eiSC0xFrsAn3tyywhf1Doc.webp", "XjIBmKhkJNUX4V6Lzg455xbXyc.webp"] },
    { type: "pair", images: ["7Xxh7CfbPfoiZ8T4jeOvC869wLU.webp", "AQI0BIuD4swHfSC66SOEOTYjsxA.webp"] },
    { type: "label", text: { en: "Mood Board with Design Process" } },
    {
      type: "imageCopy",
      side: "left",
      image: "Uxv3NTvre7I7wnFdf4JRnQvAQ0.webp",
      blocks: [
        {
          heading: { en: "Research & Direction" },
          muted: true, // Framer では灰色の本文
          body: {
            en: "While a fashion show spotlights models and clothing, the backstage crew makes the performance possible. To represent these unseen hands, we based the creative direction on the balance between the visible show and the invisible support, making the backstage reality the core concept of the visual story.",
            ja: "ファッションショーで観客の目を引くのは、ランウェイを歩くモデルや、そこで披露されるデザインです。しかし、その華やかな舞台は、多くのスタッフの仕事によって成り立っています。そうした舞台裏でショーを支える人々に着目し、「見えるもの」と「見えない支え」の対比をクリエイティブの軸に設定。舞台裏で働く人々のリアルな姿を、ビジュアルの物語の核に据えました。",
          },
        },
        {
          heading: { en: "Design & Rationale" },
          body: {
            en: "Designed a visual that represents the process of putting a fashion show together. To convey the movement of a live event, I developed a concept where clothes and accessories change on a walking model, similar to a \"dress-up doll.\" I proposed three distinct visual variations of this transformation to be displayed floor by floor, allowing the \"live change\" story to unfold as visitors moved up through the Laforet Harajuku building.",
            ja: "ファッションショーが完成するまでの過程を表現するビジュアルをデザインしました。ライブイベントならではの動きを伝えるため、モデルが歩くにつれて服や小物が「着せ替え人形」のように変化していくアイデアを考案。変化の過程を3つのビジュアルに分け、各フロアに展示することを提案しました。来場者がラフォーレ原宿の館内を上階へ進むにつれて、「ライブチェンジ」の物語を追体験できる構成にしました。",
          },
        },
      ],
    },
    {
      type: "imageCopy",
      side: "right",
      image: "kSKIhV4xDQFGdgL1AjkMUAoVnU.webp",
      blocks: [
        {
          heading: { en: "Results & Metrics" },
          body: {
            en: "As the principal designer, I was responsible for the concept development, all of the graphics, art direction support, and the final Photoshop composition. Then used this visual to scale the design across the venue and marketing collateral.",
            ja: "コンセプトの立案から、すべてのグラフィック制作、アートディレクションのサポート、Photoshopでの最終合成までを担当しました。さらに、メインビジュアルを軸に、会場装飾や販促ツール全体へとデザインを展開しました。",
          },
        },
      ],
    },
  ],

  previous: "fashion-connect",
  next: "vogue-fno-2015",
};
