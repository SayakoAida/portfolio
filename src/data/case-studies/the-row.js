// The Row ケーススタディの文章と画像（Figma「The Row - Web audit UX Design」の英語版と日本語版から）
// 日本語版で日本語にするのは本文の文章だけです。ラベル、見出し、キャプションは Figma と同じく英語のままです。
// 文章の中の「\n」は、パソコンの画面で改行する位置です（スマホでは自然に折り返します）。
// 画像は public/images/the-row/ に保存しています。

const IMG = "/images/the-row/";

// 監査で見つけた9件の改善点。下の「エリアごとの比較」の BEFORE にも同じ文を使います
const issue = {
  1: { en: "No selected state in the main navigation", ja: "メインナビに選択中の表示がない" },
  2: { en: "The current page in the breadcrumb looks like every other item", ja: "パンくずの現在地が他の項目と同じ見た目" },
  3: { en: "No result count", ja: "結果件数が表示されない" },
  4: { en: "Active filters are not shown", ja: "適用中のフィルターが表示されない" },
  5: { en: "Products cannot be saved from the card", ja: "商品カードから保存できない" },
  6: { en: "Currency and price split across two lines", ja: "通貨と価格が2行に分かれている" },
  7: { en: "Language selector does not look selectable", ja: "言語セレクタが選択できるように見えない" },
  "8a": { en: "Email field has only a placeholder", ja: "メール入力欄にプレースホルダーしかない" },
  "8b": { en: "Send button is a lone “>”", ja: "送信ボタンが「>」だけ" },
  9: { en: "Unclear whether the consent box is required", ja: "同意チェックボックスが必須か分からない" },
};

// 画像の位置と大きさ。box は Figma の画面の枠、render は影まで含めた書き出し画像の範囲（どちらもセクション内の座標）
// 影の分だけ画像を枠の外へはみ出させて、Figma と同じ見え方にします
const shot = (file, box, render) => ({ src: IMG + file, box, render });

// 番号の印（ピン）。x, y は Figma 上の円の左上。表示するときに画像の枠に対する割合へ直します
const pin = (n, x, y) => ({ n, x, y });

export default {
  slug: "the-row",
  path: "/works/the-row",
  title: "The Row",
  heroImage: IMG + "hero.webp",

  hero: {
    top: "THE ROW  /  OUTERWEAR LISTING PAGE  /  2026",
    left: ["A QUIETER WAY", "TO BROWSE OUTERWEAR"],
    right: ["UI CASE STUDY", "DESKTOP, TABLET AND PHONE"],
  },

  intro: {
    logo: IMG + "logo.svg",
    wordmark: ["Outerwear listing", "UI case study"],
    blocks: [
      {
        label: "Overview",
        num: "01",
        heading: {
          en: "Keeping the brand tone while making the page easier to use",
          ja: "ブランドトーンを保ったまま、使いやすい一覧ページへ",
        },
        body: {
          en: "The Row’s women’s outerwear page is quiet and refined, but it is hard to tell where you are on the page and which filters are on. This project redesigns the Women’s Outerwear listing page for desktop, tablet and phone, improving visibility and ease of use while keeping the brand’s minimal, luxurious world intact.",
          ja: "The Rowらしい静かで洗練された美しさを保ちながら、ページ内の現在位置やフィルターの選択状態がわかりにくいという課題に着目しました。本プロジェクトでは、ブランドのミニマルな世界観と高級感を維持しつつ、視認性と操作性を向上させたWomen’s Outerwear一覧ページを、デスクトップ・タブレット・スマートフォンに対応する形で再設計しました。",
        },
        credits: {
          type: ["Personal Project"],
          year: "2026",
          location: "Toronto, Canada",
          contribution: ["Heuristic Evaluation", "UI Design", "Prototyping", "Accessibility"],
          team: ["Solo designer"],
          tools: ["Figma", "Claude", "ChatGPT"],
        },
      },
      {
        label: "Problem",
        num: "02",
        heading: {
          en: "Hard to tell where you are and what is selected",
          ja: "今どこにいて、何を選んでいるかがわかりにくい",
        },
        body: {
          en: "An audit of the current page found 9 issues. Active filters showed only as a number, so it was hard to tell what was selected, and the single row of category links gave no clear sense of where you are. Currency and price also sat on two lines, which slowed down reading the price.",
          ja: "現在のページを監査した結果、9件の改善点が見つかりました。適用中のフィルターは数字のみで選択内容がわかりにくく、カテゴリーリンクも横並びのため、現在のページ位置を直感的に把握しづらい状態です。また、通貨と価格が2行に分かれ、価格の読み取りに一瞬引っかかります。",
        },
      },
      {
        label: "Solution",
        num: "03",
        heading: {
          en: "A persistent left menu that always shows where you are",
          ja: "常設の左メニューで、いつでも現在地がわかる構成に",
        },
        body: {
          en: "A persistent left menu, inspired by CELINE, keeps the current category path in view. Filters come together in one drawer that opens from the left. Below 1024px the menu folds into a panel, so every screen size works the same way.",
          ja: "CELINEを参考に常設の左メニューを設け、現在のカテゴリー階層を常に把握できるようにしました。フィルターは左から開く単一のドロワーに集約。1024px未満ではメニューを折りたたみ式に切り替え、すべての画面サイズで一貫した操作性を実現しました。",
        },
      },
    ],
  },

  problem: {
    eyebrow: "01  /  Audit",
    title: "Finding the issues, one by one.",
    lead: {
      en: "To find what could be better,\nI marked each spot that caught my attention, one by one.",
      ja: "改善の余地がある箇所を洗い出すため、\n気になった部分に一つずつマークをつけていきました。",
    },
    why: {
      en: "I then tied each one to a Nielsen heuristic or a WCAG criterion,\nso every change has a clear reason.",
      ja: "そのあとでニールセンの原則やWCAGの達成基準と結びつけ、\n改善の根拠を明確にしました。",
    },
    whyMuted: false,
  },

  audit: {
    image: shot("audit.webp", { x: 240, y: 140, w: 1440, h: 1013 }, { x: 144, y: 80, w: 1632, h: 1205 }),
    alt: "The original The Row outerwear page, with numbered marks on each issue",
    // 番号の印は画像に焼き込まず、ほかの画面と同じく順番に現れるようにしています
    pins: [pin("1", 803, 155), pin("2", 501, 226), pin("3", 1498, 226), pin("4", 1546, 226), pin("5", 544, 275), pin("6", 584, 760), pin("7", 272, 972), pin("8a", 1312, 1008), pin("8b", 1605, 1002), pin("9", 1312, 1042)],
    groups: [
      { title: { en: "The current state is hidden", ja: "現状の確認ができない" }, sub: "Visibility of system status", items: [["1", "Header"], ["2", "Header"], ["3", "Filters"], ["4", "Filters"]] },
      { title: { en: "Hard to use efficiently", ja: "より効果的に使用したい" }, sub: "Flexibility and efficiency of use", items: [["5", "Product cards"]] },
      { title: { en: "Unconventional formatting", ja: "表記が一般的ではない" }, sub: "Consistency and standards", items: [["6", "Product cards"]] },
      { title: { en: "Not intuitive", ja: "直感的ではない" }, sub: "Recognition rather than recall", items: [["7", "Footer"]] },
      { title: { en: "Missing labels and instructions", ja: "ラベルと説明が足りない" }, sub: "WCAG 3.3.2", items: [["8a", "Footer"], ["8b", "Footer"], ["9", "Footer"]] },
    ],
  },

  photo: { src: IMG + "boutique.webp", alt: "A quiet boutique with coats on a rail" },

  solution: {
    eyebrow: "02  /  Solution",
    title: "Kept it quiet,\nmade the state visible.",
    lead: {
      en: "The left menu makes your location clear,\nand active filters sit right beside the products.\nAll 9 issues found in the audit are addressed.",
      ja: "左メニューで現在の位置を明確にし、\n適用中のフィルターは商品一覧のすぐそばに表示。\n監査で特定した9件すべての課題に取り組みました。",
    },
    why: {
      en: "To keep the brand’s character, I added as little as possible and redesigned through placement and hierarchy.",
      ja: "ブランドらしさを残すため、要素はなるべく足さずに配置と階層でリデザインしました。",
    },
    whyMuted: true,
  },

  beforeAfter: {
    before: shot("before.webp", { x: 160, y: 140, w: 1600, h: 1140 }, { x: 80, y: 90, w: 1760, h: 1300 }),
    after: shot("after.webp", { x: 160, y: 1446, w: 1600, h: 1444 }, { x: 80, y: 1396, w: 1760, h: 1605 }),
    beforeLabel: "BEFORE",
    afterLabel: "AFTER  /  A PERSISTENT LEFT MENU AND VISIBLE FILTERS",
  },

  round: {
    eyebrow: "03  /  Before and after, by area",
    title: "Every area, one rule:\nkeep it minimal.",
    lead: {
      en: "For each area where the audit found issues,\nthe original site and the final design sit side by side.\nThe numbers on each mockup match the notes below.",
      ja: "監査で課題が見つかった箇所ごとに、元のサイトと最終デザインを並べました。\nモックアップの各番号は下の説明と対応しています。",
    },
  },

  areas: [
    {
      title: "Header and navigation",
      num: "01",
      shots: [
        { ...shot("header-before.webp", { x: 320, y: 180, w: 1280, h: 111 }, { x: 240, y: 130, w: 1440, h: 271 }), kind: "before", label: "BEFORE  /  ORIGINAL", pins: [pin("1", 820, 193), pin("2", 552, 256), pin("3", 1438, 256)] },
        { ...shot("header-after.webp", { x: 320, y: 381, w: 1280, h: 240 }, { x: 240, y: 331, w: 1440, h: 400 }), kind: "after", label: "AFTER  /  FINAL", pins: [pin("1", 318, 482), pin("2", 329, 553), pin("3", 681, 475)] },
      ],
      lead: { en: "Where you are and what is happening is now clear at a glance.", ja: "今どこにいて、何が起きているのかが、直感的にわかるようにしました。" },
      items: [
        { n: "1", before: issue[1], after: { en: "The menu stays fixed on the left, and the selected item is set slightly bolder.", ja: "メニューを常に左に固定、選択されている項目を少し太字にしました。" } },
        { n: "2", before: issue[2], after: { en: "The current page, Outerwear, is set darker with a mark in front of it.", ja: "現在地のOuterwearを濃く表示し、先頭に印を付けました。" } },
        { n: "3", before: issue[3], after: { en: "The count (2) now sits beside the page title.", ja: "ページタイトルの横に件数（2）を表示しました。" } },
      ],
      note: {
        en: "The top right is also reduced to four links: Search, Account, Saved and Bag, keeping only what people use again and again while shopping. Stores, used less often, moves to the footer as “Locations”, and Login becomes “Account”, which still makes sense after signing in.",
        ja: "あわせて、右上はSearch、Account、Saved、Bagの4つに絞りました。買い物中に何度も使うものだけを残すためです。使う頻度の低いStoresは「Locations」としてフッターへ移し、Loginはログイン後も意味が通じる「Account」にまとめました。",
      },
    },
    {
      title: "Filters",
      num: "02",
      shots: [
        { ...shot("filters-before.webp", { x: 320, y: 180, w: 1280, h: 40 }, { x: 240, y: 130, w: 1440, h: 200 }), kind: "before", label: "BEFORE  /  ORIGINAL", pins: [pin("4", 1475, 187)] },
        { ...shot("filters-toolbar.webp", { x: 320, y: 310, w: 1280, h: 69 }, { x: 240, y: 260, w: 1440, h: 229 }), kind: "after", pins: [pin("4", 417, 292)] },
        { ...shot("filters-drawer.webp", { x: 320, y: 419, w: 1280, h: 800 }, { x: 240, y: 369, w: 1440, h: 960 }), kind: "after", gap: "small", label: "AFTER  /  FINAL, TOOLBAR AND FILTER DRAWER", pins: [] },
      ],
      lead: { en: "Which filters are on is now visible, and they can be changed right there.", ja: "どの条件で絞り込んでいるのかが見え、その場で変えられるようにしました。" },
      items: [
        { n: "4", before: issue[4], after: { en: "Active filters appear as chips beside the Filters button. Each one can be removed with its ×.", ja: "Filtersボタンの隣に、適用中の条件をチップで表示しました。×で1つずつ外せます。" } },
      ],
      note: {
        en: "The panel also opens as a left drawer, and the apply button shows the number of results. People see the count before applying and can avoid filters that return nothing. The drawer opens on the same side as the left menu, so there is only ever one overlay.",
        ja: "あわせて、パネルは左のドロワーで開き、決定ボタンに絞り込み後の件数を表示するようにしました。決定する前に結果の数が分かり、0件になる絞り込みを避けられるようにするためです。ドロワーは左メニューと同じ側に開くので、画面の重なりは1つだけです。",
      },
    },
    {
      title: "Product cards",
      num: "03",
      cards: [
        { ...shot("card-before.webp", { x: 320, y: 180, w: 360, h: 601 }, { x: 240, y: 130, w: 520, h: 761 }), kind: "before", label: "BEFORE  /  ORIGINAL", pins: [pin("5", 640, 189), pin("6", 611, 730)] },
        { ...shot("card-after.webp", { x: 754, y: 180, w: 384, h: 601 }, { x: 669, y: 127, w: 556, h: 772 }), kind: "after", label: "AFTER  /  FINAL", pins: [pin("5", 1146, 743), pin("6", 975, 743)] },
      ],
      lead: { en: "Clearer, and easier to use.", ja: "分かりやすく、更に使いやすくを目指しました。" },
      items: [
        { n: "5", before: issue[5], after: { en: "A save button sits beside the price on each card.", ja: "カードの価格の横に保存ボタンを置きました。" } },
        { n: "6", before: issue[6], after: { en: "Combined into one line: “CAD $4,730”.", ja: "「CAD $4,730」と1行にまとめました。" } },
      ],
    },
    {
      title: "Footer",
      num: "04",
      shots: [
        { ...shot("footer-before.webp", { x: 320, y: 180, w: 1280, h: 178 }, { x: 240, y: 130, w: 1440, h: 338 }), kind: "before", label: "BEFORE  /  ORIGINAL", pins: [pin("7", 345, 217), pin("8b", 1533, 244), pin("8a", 1271, 245), pin("9", 1271, 279)] },
        { ...shot("footer-after.webp", { x: 320, y: 448, w: 1280, h: 224 }, { x: 240, y: 398, w: 1440, h: 384 }), kind: "after", pins: [pin("7", 318, 626), pin("8a", 318, 507), pin("8b", 584, 504), pin("9", 318, 579)] },
        { ...shot("footer-locale.webp", { x: 320, y: 712, w: 1280, h: 800 }, { x: 240, y: 662, w: 1440, h: 960 }), kind: "after", gap: "small", label: "AFTER  /  FINAL, FOOTER AND COUNTRY PANEL", pins: [] },
      ],
      lead: {
        en: "The footer moves below the fold for a simpler look, and words now explain each field and checkbox.",
        ja: "フッターをスクロールして見える位置に置くことでよりシンプルな見た目に。入力やチェックの意味を言葉で伝えるようにしました。",
      },
      items: [
        { n: "7", before: issue[7], after: { en: "Language, country and currency are combined into one link, underlined to show it can be pressed. It opens a panel from the left where countries are listed by region, each with its currency, and language is chosen separately.", ja: "言語、国、通貨を1つのリンクにまとめ、下線で押せることを示しました。押すと左からパネルが開き、国は地域ごとの一覧から選べて、国名の横に通貨が出ます。言語は別に選べます。" } },
        { n: "8a", before: issue["8a"], after: { en: "An “Email address” label sits above the field.", ja: "入力欄の上に「Email address」のラベルを置きました。" } },
        { n: "8b", before: issue["8b"], after: { en: "A black button that says “Subscribe” in words.", ja: "文字で「Subscribe」と書いた黒いボタンにしました。" } },
        { n: "9", before: issue[9], after: { en: "Marked “(Required)”, with a larger checkbox.", ja: "「(Required)」と明記し、チェックボックスを大きくしました。" } },
      ],
    },
  ],

  rules: {
    title: "Interaction rules",
    num: "05",
    tiles: [
      { kind: "link", text: "Clear all", caption: "1  LINK  /  UNDERLINE" },
      { kind: "chip", text: "Size: 38", caption: "2  BUTTON  /  OUTLINE" },
      { kind: "primary", text: "Subscribe", caption: "3  PRIMARY  /  BLACK" },
    ],
    lead: {
      en: "Across the page, interactions take only three looks. Icons are limited to plain marks whose meaning is clear at once, such as +, × and the save mark.",
      ja: "ページ全体で、操作の見た目を3種類に絞りました。アイコンは「＋」「×」や保存の印など、意味がすぐ伝わる最小限のものだけにしています。",
    },
    list: [
      { en: "Links are underlined.", ja: "リンクは下線で示します。" },
      { en: "Anything you can select or remove has an outline.", ja: "選択できるものや外せるものは枠線で示します。" },
      { en: "Only the most important action on the page is black.", ja: "そのページで一番大事な操作だけを黒で示します。" },
    ],
  },

  motionDesktop: {
    title: "In motion  /  Desktop",
    text: {
      en: "The menu, the filter drawer and the keyboard path, recorded in the working browser prototype at 1440px.",
      ja: "メニュー、フィルターのドロワー、キーボード操作の流れを、1440pxの動くブラウザプロトタイプで録画しました。",
    },
    gif: IMG + "motion-desktop.gif",
    caption: "MENU AND FILTERS  /  SCROLL, OPEN AND CLOSE",
  },

  motionPhone: {
    title: "In motion  /  Phone",
    text: {
      en: "The full screen menu and the filter drawer, recorded at 390px.",
      ja: "全画面のメニューとフィルターのドロワーを、390pxで録画しました。",
    },
    phones: [
      { gif: IMG + "motion-phone-menu.gif", caption: "MENU  /  OPEN AND CLOSE" },
      { gif: IMG + "motion-phone-filters.gif", caption: "FILTERS  /  THE DRAWER OPENS, THE RESULTS UPDATE" },
    ],
  },

  photoSplit: { src: IMG + "photo-split.webp", alt: "The phone menu beside a coat on a chair" },

  widthIntro: {
    eyebrow: "Every width",
    title: "One navigation.\nEvery width.",
    lead: {
      en: "On tablet and phone, the desktop menu\nfolds into a panel as it is.",
      ja: "タブレットとスマートフォンでは、デスクトップのメニューが\nそのままパネルに折りたたまれます。",
    },
  },

  widths: {
    title: "One navigation, every width",
    num: "06",
    text: {
      en: "Desktop shows a fixed menu. Tablet and phone hold the same items, in the same order, in a panel.",
      ja: "デスクトップでは固定のメニューを表示し、タブレットとスマートフォンでは同じ項目を同じ順序でパネルに収めます。",
    },
    desktop: { ...shot("width-desktop.webp", { x: 512, y: 360, w: 896, h: 604 }, { x: 432, y: 310, w: 1056, h: 764 }), caption: "DESKTOP  /  1440PX" },
    tablet: { ...shot("width-tablet.webp", { x: 512, y: 1104, w: 467, h: 560 }, { x: 432, y: 1054, w: 628, h: 720 }), caption: "TABLET  /  834PX" },
    phone: { ...shot("width-phone.webp", { x: 1141, y: 1104, w: 267, h: 560 }, { x: 1087, y: 1078, w: 375, h: 664 }), caption: "PHONE  /  390PX" },
  },

  previous: "rituale",
  next: "thermea",
};
