// Rituale ケーススタディの文章と画像。Thermea Spa Village と同じ構成で見せます（src/views/works/Rituale.astro）。
// 日本語版で日本語にするのは本文の文章だけです。ラベルや見出しは英語のままです。
// 文章の中の「\n」は、パソコンの画面で改行する位置です。空行（\n\n）は段落の区切りです。

export default {
  "slug": "rituale",
  "path": "/works/rituale-concept",
  "title": "Rituale",
  "hero": "IuzpYpKwX8Uh6Zdz4KRh7GS3mqk.webp",
  "heroMobile": "O3TLV0FgdWX152whmwYNqkfjyUI.webp",
  "heroText": {
    "left": [
      "SELF-INITIATED PROJECT",
      "2026 (3 WEEKS)"
    ],
    "right": [
      "DESIGN SYSTEM",
      "UI DESIGN"
    ]
  },
  "intro": {
    "name": "RITUALE",
    "wordmark": [
      "Design system",
      "UI design"
    ],
    "blocks": [
      {
        "label": "Overview",
        "num": "01",
        "body": {
          "en": "Rituale is a concept app designed to help you build sustainable routines without burnout. It follows an intent-over-outcome model, where any effort counts and growth is treated as a forgiving process.\n\nThis case study is about the visual foundation behind it. I built a design system from scratch: the colour palette, the type scale, and the interactive components, structured so the interface stays consistent as it grows.",
          "ja": "Ritualeは、無理なく続けられる習慣づくりをサポートするコンセプトアプリです。成果よりも日々の取り組みを大切にし、小さな努力も前向きに捉えながら、自分のペースで成長できることを目指しています。\n\nこのケーススタディでは、アプリ全体のビジュアルを支えるデザインの基盤づくりに焦点を当てています。カラーパレット、文字サイズのルール、操作に応じて変化するコンポーネントまで、デザインシステムをゼロから構築しました。画面や機能が増えても、統一感のあるビジュアルを保てるようにしています。"
        },
        "meta": {
          "en": [
            "Type: Self-Initiated Project, Design System, UI Design",
            "Year: 2026 (3 Weeks)",
            "Location: Toronto, CA",
            "Contribution: Design System, UI Design, Concept Building",
            "Team: Solo Designer, Collaborator: AI (Claude & Gemini)"
          ]
        }
      },
      {
        "label": "Goal",
        "num": "02",
        "heading": {
          "en": "A foundation that scales without breaking",
          "ja": "拡張しても一貫性を保てるデザインの基盤をつくる"
        },
        "body": {
          "en": "Build a foundation that prevents visual inconsistency, reduces handoff friction, and makes future mobile screens easier to design and build. I studied existing design systems and adapted their rules for this project",
          "ja": "ビジュアルのばらつきを防ぎ、デザインから実装への引き継ぎをスムーズにすることで、今後のモバイル画面も効率よく制作できる基盤をつくることを目指しました。\n\nそのために、既存のデザインシステムを調査し、それぞれのルールや考え方を参考にしながら、このプロジェクトに合う形に取り入れました。"
        }
      }
    ]
  },
  "principles": {
    "eyebrow": "01  /  Guiding Principles",
    "title": "Three principles for a system that scales",
    "lead": {
      "en": "I wanted Rituale to be as easy to build as it is to use. To hold that balance, I shaped the system around three principles:",
      "ja": "Rituale を、使いやすいのと同じくらい作りやすいものにしたいと考えました。そのバランスを保つため、3つの原則を軸にシステムを組み立てました。"
    },
    "block": {
      "title": "Guiding Principles",
      "num": "01",
      "image": "rm5SHOf5SxZALcZzBU86sRhPHk.webp",
      "items": [
        {
          "title": {
            "en": "Token Structure"
          },
          "body": {
            "en": "A colour system that stays predictable for developers and is easy to scale as the app grows. Naming tokens by what they do, not what they look like, is what lets the system grow without breaking.",
            "ja": "開発者にとって予測しやすく、アプリが大きくなっても広げやすいカラーシステム。見た目ではなく役割でトークンに名前をつけることで、システムが崩れずに育っていけます。"
          }
        },
        {
          "title": {
            "en": "Colour Harmony"
          },
          "body": {
            "en": "Hues are managed through HSBA values to keep a consistent visual rhythm, so people can recognize habit categories and moods through subtle colour shifts.",
            "ja": "色相を HSBA の値で管理して、見た目のリズムをそろえました。わずかな色の違いで、習慣のカテゴリーや気分を見分けられるようにしています。"
          }
        },
        {
          "title": {
            "en": "Functional Accessibility"
          },
          "body": {
            "en": "The system meets WCAG 2.1 Level AA. The aim was an interface that is as inclusive as it is aesthetic, with high contrast clarity for every user.",
            "ja": "システムは WCAG 2.1 のレベル AA を満たしています。美しさと同じくらい誰にとっても使いやすく、どのユーザーにもはっきり見えるコントラストのある画面を目指しました。"
          }
        }
      ]
    }
  },
  "system": {
    "eyebrow": "02  /  The System",
    "title": "Guided by the concept",
    "lead": {
      "en": "Because Rituale should feel calm and forgiving, the system avoids sharp colours and strong motion. That intent guided every choice below.",
      "ja": "Rituale は穏やかでやさしく感じられるものであってほしいので、システムでは強い色や激しい動きを避けています。この考えが、以下のすべての判断の指針になりました。"
    },
    "areas": [
      {
        "title": "Token naming",
        "num": "02",
        "body": {
          "en": "Every token is built from three parts: Element, Tone plus State. An element like Fill or Line, a tone like Brand or Success, a state like Selected or Disabled. Naming by purpose gives design and engineering a shared language.",
          "ja": "すべてのトークンは、Element、Tone、State の3つの部分でできています。Fill や Line などの要素、Brand や Success などのトーン、Selected や Disabled などの状態です。役割で名前をつけることで、デザインと開発が同じ言葉で話せるようになります。"
        },
        "image": "AOye3uLtpElsEnWn8JwLfbHK5gI.webp"
      },
      {
        "title": "Micro interactions",
        "num": "03",
        "body": {
          "en": "Each state gives clear feedback. The pressed state shrinks by 5% to feel like a physical press.",
          "ja": "どの状態でも、はっきりとした反応を返します。押したときは5%小さくなり、実際にボタンを押したような感触を出しています。"
        },
        "image": "t3a23t7XV3UhycEqHFZLCK7kQQ.webp"
      },
      {
        "title": "Colour",
        "num": "04",
        "body": {
          "en": "The same hue maps to related roles, like fillSelected and lineSelected, so active states feel unified. They stay separate semantic tokens, so any one can change later without affecting the rest.",
          "ja": "fillSelected と lineSelected のように、関連する役割には同じ色相を割り当て、選択中の状態に統一感を持たせました。それぞれは別の意味のトークンとして分けてあるので、あとからひとつだけ変えても、ほかには影響しません。"
        },
        "image": "KAIjePKoynJumL3W0ao9bNY3KCo.webp"
      },
      {
        "title": "Typography",
        "num": "05",
        "body": {
          "en": "A type scale on a 1.125 (Major Second) ratio creates a quiet hierarchy. Instrument Serif for headings, Be Vietnam Pro for legible body copy.",
          "ja": "1.125（Major Second）の比率で文字の大きさを段階づけ、控えめな階層を作りました。見出しには Instrument Serif、読みやすい本文には Be Vietnam Pro を使っています。"
        },
        "image": "IVL3gQMrt0R0hnutO9LktxmHAo.webp"
      },
      {
        "title": "Foundations",
        "num": "06",
        "body": {
          "en": "Spacing, elevation, and border radius all follow a 4px scale, so layout stays predictable.",
          "ja": "余白、重なりの高さ、角の丸みは、すべて4pxの単位にそろえ、レイアウトを予測しやすくしました。"
        },
        "image": "CnxfFNwiyvmT0p7mloAG4Sy5TN8.webp"
      }
    ]
  },
  "components": {
    "eyebrow": "03  /  Components",
    "title": "Building blocks between tokens and screens",
    "lead": {
      "en": "With the tokens set, I built the components between them and the screens: buttons, nav bar, toggles, filter tabs, input cards. A change to a token flows through every component that uses it.",
      "ja": "トークンが決まったところで、トークンと画面のあいだをつなぐコンポーネントを作りました。ボタン、ナビゲーションバー、トグル、フィルターのタブ、入力カードです。トークンを変えると、それを使うすべてのコンポーネントに反映されます。"
    },
    "image": "Pl32BWc2PBNfBKp9QqEcY86RbJ0.webp"
  },
  "concept": {
    "eyebrow": "04  /  Product Concept",
    "title": "Progress you tend, not a streak you break",
    "lead": {
      "en": "Rituale rests on three pillars: Stillness, Intention, and Continuity.\nTogether, they support a forgiving model that celebrates sustainable growth.",
      "ja": "Rituale は、Stillness（静けさ）、Intention（意図）、Continuity（続けること）の3つの柱の上に成り立っています。\nこの3つが一緒になって、無理なく続く成長を大切にする、やさしい仕組みを支えています。"
    },
    "why": {
      "en": "To carry intent over outcome into the product, I designed a tracking feature where any effort nurtures a growing digital garden. Progress is something you tend, not a streak you can break.",
      "ja": "結果より意図を大切にする考えをプロダクトに落とし込むため、どんな努力もデジタルの庭を育てる記録機能をデザインしました。進み具合は途切れてしまう連続記録ではなく、手をかけて育てていくものです。"
    },
    "images": [
      "rCqacSTnMvMx4Qh8hAKQLoX5ro.webp",
      [
        "qsZmnlpYtQ8jgK7BOyiML8IOWOg.webp",
        "0tDv33hXczruTKaL0MpFJXzjjk.webp"
      ],
      [
        "YTyE5gKlKU1EHOQfYYmOWOJ4U0.webp",
        "7h0dGBJXBO7XJufl1Jw96OeoVnk.webp"
      ]
    ]
  },
  "prototype": {
    "eyebrow": "05  /  Prototype",
    "title": "From tokens to a working interface",
    "lead": {
      "en": "The system in use: screens built from the tokens and components above.",
      "ja": "実際に使ったシステムです。上のトークンとコンポーネントで画面を作りました。"
    },
    "why": {
      "en": "textDisabled on past dates, fillSelected on today, brandPrimary on the checkmark, moodInk on the growth bar, tagBody on the category tag. Every element traces to a named token, so the system is what the interface is made of.",
      "ja": "過去の日付には textDisabled、今日には fillSelected、チェックマークには brandPrimary、成長のバーには moodInk、カテゴリーのタグには tagBody を使っています。どの要素も名前のついたトークンにさかのぼれるので、システムそのものが画面を形づくっています。"
    },
    "image": "kmLpyIIMzoR4MYjxd9wM5AGOc.webp",
    "flow": {
      "title": "One foundation across the whole flow",
      "num": "07",
      "text": {
        "en": "The same foundation carries across the full flow: onboarding, daily home, the timer, the journal, and adding rituals.",
        "ja": "同じ土台が、オンボーディング、毎日のホーム画面、タイマー、ジャーナル、習慣の追加まで、流れ全体を通して使われています。"
      },
      "image": "p92FEuRsrq8EDSiANDdNiP9Os.webp"
    },
    "tryIt": {
      "title": "Try the prototype",
      "num": "08",
      "text": {
        "en": "The working prototype runs on the same tokens and components. Tap through it here, or open it on your phone.",
        "ja": "動くプロトタイプも、同じトークンとコンポーネントでできています。ここでそのまま操作するか、スマートフォンで開いて試せます。"
      },
      "hints": [
        {
          "en": "Check off a ritual and watch the plant grow.",
          "ja": "習慣にチェックを入れて、植物が育つのを見る。"
        },
        {
          "en": "Set how much you did. A partial effort still counts.",
          "ja": "どれだけできたかを選ぶ。少しだけでも記録に残ります。"
        },
        {
          "en": "Write in the journal and switch between Reflect and Grow.",
          "ja": "ジャーナルを書いて、Reflect と Grow を切り替える。"
        },
        {
          "en": "Start the timer, or turn on dark mode in Settings.",
          "ja": "タイマーを始める。設定からダークモードにもできます。"
        }
      ],
      "note": {
        "en": "Anything you enter stays in this browser only.",
        "ja": "入力した内容は、このブラウザの中だけに残ります。"
      },
      "open": "Open the prototype",
      "src": "/prototypes/rituale/"
    },
    "link": {
      "label": "View Design System",
      "url": "https://www.figma.com/design/uxK63ACR3fGr9y0lA6swfL/Rituale--Copy-?node-id=1-1854&p=f"
    }
  },
  "reflection": {
    "eyebrow": "Reflection",
    "title": "What worked and what to test next",
    "lead": {
      "en": "A design system is only as good as the decisions behind it. Naming tokens by function took more effort up front, but it is what lets the system flex without breaking. Next I would test how the scale holds as screens grow, and whether the forgiving tracking model reads as clearly in use as in concept.",
      "ja": "デザインシステムのよしあしは、その裏にある判断で決まります。役割でトークンに名前をつけるのは最初に手間がかかりましたが、そのおかげでシステムが崩れずに柔軟に変われます。次は、画面が増えても段階づけが保てるか、そしてやさしい記録の仕組みが、コンセプトと同じくらい実際の使用でも伝わるかを確かめたいと考えています。"
    }
  },
  "nextSteps": {
    "image": {
      "src": "CAs0jHgZ2Ccz4dR6fvKEeq5A8.webp",
      "alt": "Rituale app screens"
    },
    "title": "Next Steps",
    "num": "09",
    "items": [
      {
        "title": {
          "en": "Extend"
        },
        "body": {
          "en": "Add more component states as the screen set grows.",
          "ja": "画面が増えるのに合わせて、コンポーネントの状態を増やす。"
        }
      },
      {
        "title": {
          "en": "Validate"
        },
        "body": {
          "en": "Test the tracking feature with users to confirm it feels forgiving in practice.",
          "ja": "記録機能をユーザーとテストし、実際に使ってもやさしく感じられるかを確かめる。"
        }
      }
    ]
  },
  "previous": "vogue-fno-2015",
  "next": "thermea"
};
