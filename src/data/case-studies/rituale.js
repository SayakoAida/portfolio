// Rituale ケーススタディの文章と画像。Thermea Spa Village と同じ構成で見せます（src/views/works/Rituale.astro）。
// 日本語版で日本語にするのは本文の文章だけです。ラベルや見出しは英語のままです。
// 文章の中の「\n」は、パソコンの画面で改行する位置です。空行（\n\n）は段落の区切りです。

export default {
  "slug": "rituale",
  "path": "/works/rituale-concept",
  "title": "Rituale",
  "hero": "/images/rituale/hero.webp",
  "heroMobile": "/images/rituale/hero-mobile.webp",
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
        "heading": {
          "en": "A habit app you can keep up without pressure",
          "ja": "無理なく続けられる習慣づくりのアプリ"
        },
        "body": {
          "en": "Rituale is a concept app that helps people build habits they can keep up without pressure. It values small daily efforts over results, so users can grow at their own pace.\n\nThis case study focuses on the design system behind the app. I built it from scratch, from the color palette and type scale to interactive components.",
          "ja": "Ritualeは、無理なく続けられる習慣づくりをサポートするコンセプトアプリです。成果だけにとらわれず、少しだけできた日も一歩として記録しながら、自分のペースで成長できる体験を目指しました。\n\nこのケーススタディでは、アプリの土台となるデザインシステムを紹介します。カラーパレットや文字サイズのルールから、操作に応じて変化するコンポーネントまで作成しました。"
        },
        "credits": {
          "type": ["Personal Project"],
          "year": "2026 (3 weeks)",
          "location": "Toronto, Canada",
          "contribution": ["Concept", "Design System", "UI Design", "Prototyping", "Accessibility"],
          "team": ["Solo designer"],
          "tools": ["Figma", "Claude", "ChatGPT"]
        }
      },
      {
        "label": "Goal",
        "num": "02",
        "heading": {
          "en": "Build a system that stays consistent as the app grows",
          "ja": "画面が増えても、統一感を保てる仕組みをつくる"
        },
        "body": {
          "en": "The goal was to prevent visual inconsistencies, make developer handoff smoother, and speed up the design of future screens. I studied existing design systems and adapted their rules and principles to suit Rituale.",
          "ja": "デザインのばらつきを防ぎ、実装への引き継ぎをスムーズにすることで、今後の画面も効率よく制作できる状態を目指しました。そのために既存のデザインシステムを調査し、参考になるルールや考え方を、Ritualeに合う形で取り入れました。"
        }
      }
    ]
  },
  "principles": {
    "eyebrow": "01  /  Guiding Principles",
    "title": {
      "en": "Three principles for a system that scales",
      "ja": "3つの原則"
    },
    "lead": {
      "en": "I wanted Rituale to be as easy to build as it is to use. To hold that balance, I shaped the system around three principles:",
      "ja": "使う人にも作る人にもやさしいアプリにするため、3つの原則をもとにデザインしました。"
    },
    "block": {
      "title": "Guiding Principles",
      "num": "04",
      "image": "rm5SHOf5SxZALcZzBU86sRhPHk.webp",
      "items": [
        {
          "title": {
            "en": "Token Structure",
            "ja": "トークンの構成（Token Structure）"
          },
          "body": {
            "en": "A colour system that stays predictable for developers and is easy to scale as the app grows. Naming tokens by what they do, not what they look like, is what lets the system grow without breaking.",
            "ja": "開発者にとって分かりやすく、アプリの成長に合わせて拡張しやすいカラーシステムを目指しました。見た目ではなく、それぞれの役割に基づいてトークンに名前をつけることで、一貫性を保ちながら柔軟に対応できる仕組みにしています。"
          }
        },
        {
          "title": {
            "en": "Colour Harmony",
            "ja": "色の調和（Colour Harmony）"
          },
          "body": {
            "en": "Hues are managed through HSBA values to keep a consistent visual rhythm, so people can recognize habit categories and moods through subtle colour shifts.",
            "ja": "HSBAの値を使って色相を管理し、全体の色のバランスを整えました。色のわずかな違いによって、習慣のカテゴリーや気分を直感的に見分けられるようにしています。"
          }
        },
        {
          "title": {
            "en": "Functional Accessibility",
            "ja": "機能としてのアクセシビリティ（Functional Accessibility）"
          },
          "body": {
            "en": "The system meets WCAG 2.1 Level AA. The aim was an interface that is as inclusive as it is aesthetic, with high contrast clarity for every user.",
            "ja": "WCAG 2.1のレベルAAに準拠しています。見た目の美しさだけでなく、誰にとっても使いやすいことを大切にし、文字や要素がはっきり見えるコントラストを確保しました。"
          }
        }
      ]
    }
  },
  "system": {
    "eyebrow": "02  /  The System",
    "title": {
      "en": "Guided by the concept",
      "ja": "コンセプトから考えるデザイン"
    },
    "lead": {
      "en": "I wanted Rituale to feel calm and gentle, so I avoided strong colors and abrupt motion. Every choice below follows from that idea.",
      "ja": "穏やかでやさしい印象のアプリにしたかったので、強い色や激しい動きは使っていません。色も文字も動きも、すべてこの考えをもとに決めました。"
    },
    "areas": [
      {
        "title": "Token naming",
        "num": "05",
        "body": {
          "en": "Each token name combines three parts: Element (such as Fill or Line), Tone (such as Brand or Success), and State (such as Selected or Disabled). Naming tokens by role rather than appearance gives designers and developers a shared language.",
          "ja": "トークンの名前は、Element（FillやLineなど）、Tone（BrandやSuccessなど）、State（SelectedやDisabledなど）の3つを組み合わせて付けています。見た目ではなく役割で名付けることで、デザイナーとエンジニアが同じ言葉でやりとりできます。"
        },
        "image": "AOye3uLtpElsEnWn8JwLfbHK5gI.webp"
      },
      {
        "title": "Micro interactions",
        "num": "06",
        "body": {
          "en": "Each state gives clear feedback. Hover lightens the button and pressed deepens it, so the change shows at a glance.",
          "ja": "どの状態でも、はっきりとした反応を返します。ホバーで色が明るくなり、押すと深い色になるので、変化がひと目で分かります。"
        },
        "image": "/images/rituale/04-buttons.webp"
      },
      {
        "title": "Colour",
        "num": "07",
        "body": {
          "en": "Each colour is named by its role, like textPrimary or strokeStrong, and checked against the contrast it needs: 4.5:1 for text, 3:1 for borders and icons. Decorative lines and fills are exempt.",
          "ja": "色は textPrimary や strokeStrong のように役割で名前をつけ、必要なコントラストを確認しています。文字は4.5:1、枠線やアイコンは3:1です。装飾の線や塗りは対象外です。"
        },
        "image": "/images/rituale/05-colour.webp"
      },
      {
        "title": "Typography",
        "num": "08",
        "body": {
          "en": "A type scale on a 1.125 (Major Second) ratio creates a quiet hierarchy. Instrument Serif for headings, Be Vietnam Pro for legible body copy.",
          "ja": "1.125（Major Second）の比率で文字の大きさを段階づけ、控えめな階層を作りました。見出しには Instrument Serif、読みやすい本文には Be Vietnam Pro を使っています。"
        },
        "image": "/images/rituale/06-typography.webp"
      },
      {
        "title": "Foundations",
        "num": "09",
        "body": {
          "en": "Spacing and border radius follow a 4px scale, so layout stays predictable. Shadows appear in only three places: text fields, the Reflect and Grow knob, and the toggle switch knob.",
          "ja": "余白と角の丸みは4pxの単位にそろえ、レイアウトを予測しやすくしました。影は入力欄、Reflect と Grow のつまみ、切り替えスイッチのつまみの3か所だけに使っています。"
        },
        "image": "/images/rituale/07-foundations.webp"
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
    "image": "/images/rituale/08-components.webp"
  },
  "concept": {
    "eyebrow": "04  /  Product Concept",
    "title": "Progress you tend, not a streak you break",
    "lead": {
      "en": "Rituale is built on three pillars: Stillness, Intention, and Continuity.\nTogether, they support a gentle system for growth that lasts.",
      "ja": "Rituale は、Stillness（静けさ）、Intention（意図）、Continuity（継続）の3つを大切にしています。\nこの3つが互いに支え合うことで、無理なく、自分のペースで成長を続けられる仕組みを目指しました。"
    },
    "why": {
      "en": "To put intention before outcome, I designed a tracking feature where every effort, however small, helps a digital garden grow. Progress is not a streak that can break. It is something you tend over time.",
      "ja": "大切にしたのは、結果ではなく、取り組もうとする気持ちです。その考えをもとに、どんなに小さな一歩もデジタルの庭に積み重なり、少しずつ育っていく記録の仕組みを取り入れました。一日休んだからといって、それまでの積み重ねが途切れることはありません。日々の小さな取り組みを、庭を育てるように重ねていくことを大切にしています。"
    },
    "images": [
      "/images/rituale/01-hero.webp",
      [
        "qsZmnlpYtQ8jgK7BOyiML8IOWOg.webp",
        "0tDv33hXczruTKaL0MpFJXzjjk.webp"
      ],
      [
        "/images/rituale/02-interactive-concept.webp",
        "/images/rituale/03-daily-care-tools.webp"
      ]
    ]
  },
  "prototype": {
    "eyebrow": "05  /  Prototype",
    "title": "From tokens to a working interface",
    "lead": {
      "en": "The system in use: screens built from the tokens and components above.",
      "ja": "実際の画面にも、このデザインシステムを使用しています。"
    },
    "why": {
      "en": "textDisabled on past dates, fillSelected on today, brandPrimary on the checkmark, moodInk on the growth bar, tagBody on the category tag. Every element traces to a named token, so the system is what the interface is made of.",
      "ja": "過去の日付には textDisabled、今日の日付には fillSelected、チェックマークには brandPrimary、成長を示すバーには moodInk、カテゴリータグには tagBody を適用しました。それぞれの要素が名前のついたトークンに基づいているため、デザインシステム全体のルールが、一貫した画面づくりにつながっています。"
    },
    "image": "/images/rituale/09-home-annotated.webp",
    "flow": {
      "title": "One foundation across the whole flow",
      "num": "10",
      "text": {
        "en": "From onboarding to the daily home screen, timer, journal, and adding a habit, every screen is built on the same foundation.",
        "ja": "オンボーディングから、日々のホーム画面、タイマー、ジャーナル、習慣の追加まで、すべての画面で共通のデザインシステムを採用しています。"
      },
      "image": "/images/rituale/10-flow.webp"
    },
    "screens": {
      "title": "Every screen in one place",
      "num": "11",
      "text": {
        "en": "Every screen and state in the prototype, in light and dark. From onboarding to settings, sheets, and dialogs, they share the same tokens and components.",
        "ja": "プロトタイプの全画面と各状態を、ライトモードとダークモードで並べています。オンボーディングから設定画面、シート、ダイアログまで、共通のトークンとコンポーネントを使い、一貫性を持たせました。"
      },
      "images": [
        { "src": "/images/rituale/12-screens-core.webp", "alt": "Rituale core flow screens" },
        { "src": "/images/rituale/13-screens-settings.webp", "alt": "Rituale settings, sheets and dialogs" },
        { "src": "/images/rituale/14-screens-light-dark.webp", "alt": "Rituale screens in light and dark mode" }
      ]
    },
    "tryIt": {
      "title": "Try the prototype",
      "num": "03",
      "text": {
        "en": "This working prototype is built with the design system in this case study. Try it right here, or open it in a new tab.",
        "ja": "このケーススタディで紹介するデザインシステムを使った、実際に動くプロトタイプです。この画面で操作するか、下のリンクから開いてお試しください。"
      },
      "hints": [
        {
          "en": "Check off a ritual and watch your plant grow.",
          "ja": "やることにチェックを入れて、植物の成長を見る。"
        },
        {
          "en": "Choose how much you did. Even a little counts.",
          "ja": "どれくらいできたかを選ぶ。少しだけでも記録に残ります。"
        },
        {
          "en": "Write a journal entry, then switch between Reflect and Grow.",
          "ja": "ジャーナルを書いて、ReflectとGrowを切り替える。"
        },
        {
          "en": "Start a timer.",
          "ja": "タイマーを始める。"
        },
        {
          "en": "Turn on dark mode in Settings.",
          "ja": "設定でダークモードに切り替える。"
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
    "num": "12",
    "items": [
      {
        "title": {
          "en": "Build"
        },
        "body": {
          "en": "Carry the design system's tokens into code and turn the prototype into a working app.",
          "ja": "デザインシステムのトークンをそのままコードに移し、プロトタイプを実際に使えるアプリにする。"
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
