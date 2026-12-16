// Rituale ケーススタディの文章と画像（Framer のページと同じ内容）
// 日本語版で日本語にするのは本文の文章（background、body、items の body）だけです。
// 小見出しや見出しは en だけ書けば、日本語版にも英語のまま表示されます。日本語訳はたたき台です。

export default {
  slug: "rituale",
  path: "/works/rituale-concept",
  hero: "IuzpYpKwX8Uh6Zdz4KRh7GS3mqk.webp",
  heroMobile: "O3TLV0FgdWX152whmwYNqkfjyUI.webp",
  infoImage: "tFOhwUUDuPRdSmZ1iOx553Jkgg.webp",

  title: "Rituale",
  type: { en: ["Self-Initiated Project", "Mini Design System", "UI Design"] },
  year: "2026 (3 Weeks)",
  location: { en: "Toronto, CA" },
  background: {
    en: "Rituale is a concept app designed to help you build sustainable routines without burnout. It follows an intent-over-outcome model, where any effort counts and growth is treated as a forgiving process.\n\nThis case study is about the visual foundation behind it. I built a mini design system from scratch: the colour palette, the type scale, and the interactive components, structured so the interface stays consistent as it grows.",
    ja: "Rituale は、燃え尽きることなく続けられる習慣づくりを助けるコンセプトアプリです。結果より意図を大切にする考え方にもとづき、どんな小さな努力も数に入れ、成長をやさしく見守るものとして扱います。\n\nこのケーススタディは、その裏にあるビジュアルの土台についてのものです。カラーパレット、文字の大きさの段階、操作できるコンポーネントまで、ミニデザインシステムを一から作り、画面が増えても見た目の一貫性が保たれるように組み立てました。",
  },
  contribution: { en: ["Mini Design System", "UI Design", "Concept Building"] },
  team: { en: ["Solo Designer", "Collaborator: AI (Claude & Gemini)"] },

  sections: [
    {
      type: "panel",
      rows: ["rm5SHOf5SxZALcZzBU86sRhPHk.webp"],
      columns: [
        { groups: [{
          eyebrow: { en: "Goal" },
          heading: { en: "A foundation that scales without breaking" },
          body: {
            en: "Build a foundation that prevents visual inconsistency, reduces handoff friction, and makes future mobile screens easier to design and build. I studied existing design systems and adapted their rules for this project",
            ja: "見た目のばらつきを防ぎ、開発への受け渡しの手間を減らし、これからのモバイル画面をデザインしやすく、作りやすくする土台を作ること。既存のデザインシステムを研究し、そのルールをこのプロジェクトに合わせて取り入れました。",
          },
        }] },
        { groups: [{
          eyebrow: { en: "Guiding Principles" },
          heading: { en: "Three principles for a system that scales" },
          ink: true, // Framer では黒の本文
          body: {
            en: "I wanted Rituale to be as easy to build as it is to use. To hold that balance, I shaped the system around three principles:",
            ja: "Rituale を、使いやすいのと同じくらい作りやすいものにしたいと考えました。そのバランスを保つため、3つの原則を軸にシステムを組み立てました。",
          },
          items: [
            { title: { en: "Token Structure" }, body: { en: "A colour system that stays predictable for developers and is easy to scale as the app grows. Naming tokens by what they do, not what they look like, is what lets the system grow without breaking.", ja: "開発者にとって予測しやすく、アプリが大きくなっても広げやすいカラーシステム。見た目ではなく役割でトークンに名前をつけることで、システムが崩れずに育っていけます。" } },
            { title: { en: "Colour Harmony" }, body: { en: "Hues are managed through HSBA values to keep a consistent visual rhythm, so people can recognize habit categories and moods through subtle colour shifts.", ja: "色相を HSBA の値で管理して、見た目のリズムをそろえました。わずかな色の違いで、習慣のカテゴリーや気分を見分けられるようにしています。" } },
            { title: { en: "Functional Accessibility" }, body: { en: "The system meets WCAG 2.1 Level AA. The aim was an interface that is as inclusive as it is aesthetic, with high contrast clarity for every user.", ja: "システムは WCAG 2.1 のレベル AA を満たしています。美しさと同じくらい誰にとっても使いやすく、どのユーザーにもはっきり見えるコントラストのある画面を目指しました。" } },
          ],
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["AOye3uLtpElsEnWn8JwLfbHK5gI.webp"],
      columns: [
        { groups: [
          {
            eyebrow: { en: "The System" },
            heading: { en: "Guided by the concept" },
            body: {
              en: "Because Rituale should feel calm and forgiving, the system avoids sharp colours and strong motion. That intent guided every choice below.",
              ja: "Rituale は穏やかでやさしく感じられるものであってほしいので、システムでは強い色や激しい動きを避けています。この考えが、以下のすべての判断の指針になりました。",
            },
          },
          {
            heading: { en: "Token naming" },
            body: {
              en: "Every token is built from three parts: Element, Tone plus State. An element like Fill or Line, a tone like Brand or Success, a state like Selected or Disabled. Naming by purpose gives design and engineering a shared language.",
              ja: "すべてのトークンは、Element、Tone、State の3つの部分でできています。Fill や Line などの要素、Brand や Success などのトーン、Selected や Disabled などの状態です。役割で名前をつけることで、デザインと開発が同じ言葉で話せるようになります。",
            },
          },
        ] },
      ],
    },
    {
      type: "panel",
      rows: ["t3a23t7XV3UhycEqHFZLCK7kQQ.webp"],
      columns: [
        { groups: [{
          eyebrow: { en: "The System" },
          heading: { en: "Micro interactions" },
          body: {
            en: "Each state gives clear feedback. The pressed state shrinks by 5% to feel like a physical press.",
            ja: "どの状態でも、はっきりとした反応を返します。押したときは5%小さくなり、実際にボタンを押したような感触を出しています。",
          },
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["KAIjePKoynJumL3W0ao9bNY3KCo.webp"],
      columns: [
        { groups: [{
          eyebrow: { en: "The System" },
          heading: { en: "Colour" },
          body: {
            en: "The same hue maps to related roles, like fillSelected and lineSelected, so active states feel unified. They stay separate semantic tokens, so any one can change later without affecting the rest.",
            ja: "fillSelected と lineSelected のように、関連する役割には同じ色相を割り当て、選択中の状態に統一感を持たせました。それぞれは別の意味のトークンとして分けてあるので、あとからひとつだけ変えても、ほかには影響しません。",
          },
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["IVL3gQMrt0R0hnutO9LktxmHAo.webp"],
      columns: [
        { groups: [{
          eyebrow: { en: "The System" },
          heading: { en: "Typography" },
          body: {
            en: "A type scale on a 1.125 (Major Second) ratio creates a quiet hierarchy. Instrument Serif for headings, Be Vietnam Pro for legible body copy.",
            ja: "1.125（Major Second）の比率で文字の大きさを段階づけ、控えめな階層を作りました。見出しには Instrument Serif、読みやすい本文には Be Vietnam Pro を使っています。",
          },
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["CnxfFNwiyvmT0p7mloAG4Sy5TN8.webp"],
      columns: [
        { groups: [{
          eyebrow: { en: "The System" },
          heading: { en: "Foundations" },
          body: {
            en: "Spacing, elevation, and border radius all follow a 4px scale, so layout stays predictable.",
            ja: "余白、重なりの高さ、角の丸みは、すべて4pxの単位にそろえ、レイアウトを予測しやすくしました。",
          },
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["Pl32BWc2PBNfBKp9QqEcY86RbJ0.webp"],
      columns: [
        { groups: [{
          eyebrow: { en: "Components" },
          heading: { en: "Building blocks between tokens and screens" },
          body: {
            en: "With the tokens set, I built the components between them and the screens: buttons, nav bar, toggles, filter tabs, input cards. A change to a token flows through every component that uses it.",
            ja: "トークンが決まったところで、トークンと画面のあいだをつなぐコンポーネントを作りました。ボタン、ナビゲーションバー、トグル、フィルターのタブ、入力カードです。トークンを変えると、それを使うすべてのコンポーネントに反映されます。",
          },
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["rCqacSTnMvMx4Qh8hAKQLoX5ro.webp", ["qsZmnlpYtQ8jgK7BOyiML8IOWOg.webp", "0tDv33hXczruTKaL0MpFJXzjjk.webp"], ["YTyE5gKlKU1EHOQfYYmOWOJ4U0.webp", "7h0dGBJXBO7XJufl1Jw96OeoVnk.webp"]],
      columns: [
        { groups: [{
          eyebrow: { en: "Product Concept" },
          heading: { en: "Progress you tend, not a streak you break" },
          body: {
            en: "Rituale rests on three pillars: Stillness, Intention, and Continuity.\nTogether, they support a forgiving model that celebrates sustainable growth.\n\nTo carry intent over outcome into the product, I designed a tracking feature where any effort nurtures a growing digital garden. Progress is something you tend, not a streak you can break.",
            ja: "Rituale は、Stillness（静けさ）、Intention（意図）、Continuity（続けること）の3つの柱の上に成り立っています。\nこの3つが一緒になって、無理なく続く成長を大切にする、やさしい仕組みを支えています。\n\n結果より意図を大切にする考えをプロダクトに落とし込むため、どんな努力もデジタルの庭を育てる記録機能をデザインしました。進み具合は途切れてしまう連続記録ではなく、手をかけて育てていくものです。",
          },
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["kmLpyIIMzoR4MYjxd9wM5AGOc.webp"],
      columns: [
        { groups: [{
          eyebrow: { en: "Prototype" },
          heading: { en: "From tokens to a working interface" },
          body: {
            en: "The system in use: screens built from the tokens and components above.\n\ntextDisabled on past dates, fillSelected on today, brandPrimary on the checkmark, brandAchievement on the growth bar, tagBody on the category tag. Every element traces to a named token, so the system is what the interface is made of.",
            ja: "実際に使ったシステムです。上のトークンとコンポーネントで画面を作りました。\n\n過去の日付には textDisabled、今日には fillSelected、チェックマークには brandPrimary、成長のバーには brandAchievement、カテゴリーのタグには tagBody を使っています。どの要素も名前のついたトークンにさかのぼれるので、システムそのものが画面を形づくっています。",
          },
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["p92FEuRsrq8EDSiANDdNiP9Os.webp"],
      columns: [
        { groups: [{
          eyebrow: { en: "Prototype" },
          heading: { en: "One foundation across the whole flow" },
          body: {
            en: "The same foundation carries across the full flow: onboarding, daily home, the timer, the journal, and adding rituals.",
            ja: "同じ土台が、オンボーディング、毎日のホーム画面、タイマー、ジャーナル、習慣の追加まで、流れ全体を通して使われています。",
          },
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["CAs0jHgZ2Ccz4dR6fvKEeq5A8.webp"],
      columns: [
        { groups: [
          {
            eyebrow: { en: "Reflection" },
            heading: { en: "What worked and what to test next" },
            body: {
              en: "A design system is only as good as the decisions behind it. Naming tokens by function took more effort up front, but it is what lets the system flex without breaking. Next I would test how the scale holds as screens grow, and whether the forgiving tracking model reads as clearly in use as in concept.",
              ja: "デザインシステムのよしあしは、その裏にある判断で決まります。役割でトークンに名前をつけるのは最初に手間がかかりましたが、そのおかげでシステムが崩れずに柔軟に変われます。次は、画面が増えても段階づけが保てるか、そしてやさしい記録の仕組みが、コンセプトと同じくらい実際の使用でも伝わるかを確かめたいと考えています。",
            },
          },
          {
            heading: { en: "Next Steps" },
            items: [
              { title: { en: "Extend" }, body: { en: "Add dark mode and more component states as the screen set grows.", ja: "画面が増えるのに合わせて、ダークモードとコンポーネントの状態を増やす。" } },
              { title: { en: "Validate" }, body: { en: "Test the tracking feature with users to confirm it feels forgiving in practice.", ja: "記録機能をユーザーとテストし、実際に使ってもやさしく感じられるかを確かめる。" } },
            ],
          },
        ] },
        { groups: [], button: { label: { en: "View Design System" }, url: "https://www.figma.com/design/foDZov53yCOBUUeR9Iq3mO/Rituale?node-id=1-1854&p=f" } },
      ],
    },
  ],

  previous: "vogue-fno-2015",
  next: "thermea",
};
