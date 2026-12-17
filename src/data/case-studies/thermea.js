// Thermea Spa Village ケーススタディの文章と画像。The Row と同じ構成で見せます（src/views/works/Thermea.astro）。
// 日本語版で日本語にするのは本文の文章だけです。ラベル、見出し、キャプションは The Row と同じく英語のままです。
// 文章の中の「\n」は、パソコンの画面で改行する位置です（スマホでは自然に折り返します）。
// 空行（\n\n）は段落の区切りです。画像は Framer に置いたものをそのまま使っています。

export default {
  slug: "thermea",
  path: "/works/thermea-spa",
  title: "Thermea Spa Village",
  hero: "Ir6Ka0n4zXbnV8TcA3gKylI6ggg.webp",
  heroMobile: "3NywHeWDkbhrF9wHhz6CEGHVIA.webp",

  // トップ画像の上に重ねる文字
  heroText: {
    left: ["ONE CLEAR ENTRY", "FOR THREE SPA VILLAGES"],
    right: ["UX CASE STUDY", "GLOBAL OVERVIEW AND BOOKING"],
  },

  // 概要（Overview、Problem、Solution）
  intro: {
    name: "THERMEA",
    wordmark: ["Global overview and booking", "UX case study"],
    blocks: [
      {
        label: "Overview",
        num: "01",
        heading: {
          en: "A site that guides you from choosing a location to booking",
          ja: "ロケーション選びから予約まで、迷わず進めるサイトへ",
        },
        body: {
          en: "This is a website redesign concept for Thermea Spa Village, a spa brand with three locations across Canada. While looking for a spa myself, I found it hard to compare locations, which led me to focus on how information is presented before the booking screen. I added a new Global Overview page and restructured the site so visitors can move easily from choosing a location to booking.",
          ja: "カナダに3施設を展開するスパブランド、Thermea Spa Villageのサイト改善案です。自分でスパを探した際に施設の比較に苦労した経験から、予約画面の前段階にある情報の見せ方に着目しました。Global Overviewページを新設し、施設選びから予約まで迷わず進める構成に見直しています。",
        },
        credits: {
          type: ["Personal Project"],
          year: "2025 to 2026 (7 weeks)",
          location: "Toronto, Canada",
          contribution: ["Heuristic Evaluation", "Site Mapping", "Prototyping", "Accessibility"],
          team: ["Solo designer"],
          tools: ["Figma", "Claude", "ChatGPT"],
        },
      },
      {
        label: "Problem",
        num: "02",
        heading: {
          en: "Hard to compare locations or know where to start",
          ja: "ロケーションごとの違いがわかりにくく、どこから見ればよいか迷う",
        },
        body: {
          en: "I visited the Thermea Spa Village website while looking for a spa for a special occasion. It was hard to tell how the locations and services differed, and I wasn't sure where to start. Working backward from the booking screen, I realized the problem went beyond booking usability. The details people need before they commit, such as services, pricing, and location, were not clearly organized, and comparing locations was difficult.",
          ja: "特別な日に利用するスパを探してThermea Spa Villageのサイトを訪れましたが、施設ごとの違いやサービス内容がつかみにくく、どこから見ればよいのか迷いました。サイト全体を見直すと、問題は予約の操作性だけではありませんでした。サービス内容、料金、場所など、予約前に知りたい情報が整理されておらず、施設同士の比較も難しい状態でした。",
        },
      },
      {
        label: "Solution",
        num: "03",
        heading: {
          en: "A clear entry point for the brand and reorganized information",
          ja: "ブランド全体の入口をつくり、情報を整理し直す",
        },
        body: {
          en: "Clarify the brand's entry point and streamline the path to booking. That meant cutting redundancy, improving hierarchy, and giving first-time visitors enough context to decide with confidence.",
          ja: "まず、ブランド全体を紹介するページを設け、各施設の情報へスムーズにアクセスできる構成にしました。さらに、重複する情報を整理し、内容ごとに優先順位をつけ直すことで、サービスや料金、施設の違いを把握しやすくしました。\n\n初めて訪れる人が必要な情報を見つけ、自分に合った施設やプランを納得して選び、予約へ進めるサイトを目指しました。",
        },
      },
    ],
  },

  // 01 評価の紹介
  evaluation: {
    eyebrow: "01  /  Evaluation",
    title: "Confused as a customer.",
    lead: {
      en: "I reviewed the site as a first-time visitor (Navigation, Home, Gift, and Booking pages),\nmeasured against Nielsen's 10 Usability Heuristics and WCAG 2.1,\nto find root causes rather than rely on my own reaction.",
      ja: "初めて訪れる人の目線で、ナビゲーション、ホーム、ギフト、予約の各ページを見直しました。\n個人的な感覚だけで判断せず、使いにくさの原因を客観的に捉えるため、ニールセンの10のユーザビリティ原則とWCAG 2.1を評価の基準にしました。",
    },
    why: {
      en: "As a solo project, I used AI to estimate build complexity and flag technical limits, so the E1 to E5 scores reflect a realistic team process. On a real team, these would be confirmed with stakeholders.",
      ja: "1人で進めたプロジェクトなので、作る手間の見積もりや技術的な制約の確認には AI を使い、E1 から E5 の評価が実際のチームでの進め方に近くなるようにしました。実際のチームであれば、これらは関係者と確認して決めるものです。",
    },
  },

  // 評価した画面（全体と拡大）
  audit: {
    board: { src: "VHgcHQuKj31vqfwxheVodpe3Pe0.webp", caption: "ALL FINDINGS  /  NAVIGATION, HOME, GIFT AND BOOKING" },
    closeups: [
      { src: "t0iNWU3xhdfOVcGt3qUyJwto.webp", caption: "CLOSE UP  /  NAVIGATION" },
      { src: "UNMp7gEQUutEcIxRFLAYixvlgY.webp", caption: "CLOSE UP  /  BOOKING" },
    ],
    link: { label: "View full evaluation", url: "https://www.dropbox.com/scl/fi/0psc7yuzklcuctyq0qj5l/Thermea-Spa-Village.pdf?rlkey=952t1jy0wsvxpwn1mrrehn75v&st=zefj9ob0&dl=0" },
  },

  // 今のサイトの構造
  siteMap: {
    image: { src: "TbycZh6iHCI27WlleatYtDHdjPE.webp", caption: "BEFORE  /  CURRENT SITE MAP, REPEATED CONTENT MARKED IN PURPLE" },
    title: "Mapping the current state",
    num: "01",
    body: {
      en: "Before proposing changes, I mapped the existing site structure to see where the confusion came from. The same content repeats across the tree: Explore Spa Village, Thermal Experience, and Village Rituals each appear in several places (marked in purple). That redundancy is the structural source of the maze the user feels.",
      ja: "改善案を考える前に、まず現状のサイト構造を図に起こし、情報がわかりにくくなっている原因を調べました。\n\nその結果、同じ内容がサイト内の複数の場所に繰り返し配置されていることがわかりました。たとえば、Explore Spa Village、Thermal Experience、Village Rituals へのリンクが、それぞれ異なる階層に何度も登場しています（紫色の部分）。\n\nこうした情報の重複によって、ページ同士の関係や目的がわかりにくくなり、ユーザーがサイト内で迷いやすい構造になっていました。",
    },
  },

  // 02 優先順位の紹介
  priority: {
    eyebrow: "02  /  Priority",
    title: "Opportunity matrix.",
    lead: {
      en: "I grouped the findings into themes and plotted each by user impact and effort to build.\nThe closer to the top left, the higher the impact for the lower the effort,\nso that quadrant is where I started.",
      ja: "見つかった問題をテーマごとに整理し、ユーザーへの影響度と改善に必要な工数をもとにマトリクスにまとめました。\n左上に位置する項目ほど、少ない工数で大きな改善効果が期待できるため、優先して取り組むことにしました。",
    },
    why: {
      en: "The matrix shows how I decided what to tackle first.",
      ja: "このマトリクスを使って、改善すべき課題の優先順位を決めました。",
    },
  },

  // マトリクスと10件のテーマ
  matrix: {
    image: { src: "vqXzMlVWRMPUKt8iGtQvNSx060.webp", caption: "USER IMPACT  /  EFFORT TO BUILD" },
    groups: [
      {
        title: { en: "Do first" },
        sub: "High impact, low effort",
        items: [
          ["1", { en: "Fix contrast that fails WCAG", ja: "WCAG を満たしていないコントラストを直す" }],
          ["2", { en: "Clarify vague labels and terminology", ja: "あいまいなラベルや用語を分かりやすくする" }],
          ["3", { en: "Show the current location at every step", ja: "どのステップでも今のロケーションを表示する" }],
          ["4", { en: "Spell out what the ticket and price include", ja: "チケットと料金に何が含まれるかをはっきり書く" }],
          ["5", { en: "A consistent icons", ja: "アイコンをそろえる" }],
        ],
      },
      {
        title: { en: "Major projects" },
        sub: "High impact, high effort",
        items: [
          ["6", { en: "Global Overview page", ja: "Global Overview ページ" }],
          ["7", { en: "Rebuilt booking form", ja: "予約フォームの作り直し" }],
          ["8", { en: "Inclusive locker and gender options", ja: "誰でも使えるロッカーと性別の選択肢" }],
        ],
      },
      {
        title: { en: "Quick wins / Lower priority" },
        sub: "Lower impact",
        items: [
          ["9", { en: "Missing nav categories (Dining etc)", ja: "ナビにない項目（Dining など）" }],
          ["10", { en: "Media quality", ja: "写真や動画の質" }],
        ],
      },
    ],
    clear: {
      title: "What the matrix made clear",
      num: "02",
      body: {
        en: "One problem showed up everywhere: location. You cannot compare the three sites on the home page, the booking flow shows it in an odd spot, and the confirmation screen drops it.\n\nPricing was just as unclear: you could not tell what a ticket included, or whether a massage needed one at all. And the brand story lived only on the About page.\n\nAll of it traced back to one missing entry point. That is what I set out to fix.",
        ja: "どのページにも共通して見られた問題が、ロケーション情報のわかりにくさでした。ホームページでは3つのロケーションを比較できず、予約の流れでは情報が見つけにくい場所に表示され、確認画面では表示されなくなっていました。\n\n料金についても同様に、チケットに何が含まれるのか、マッサージを利用する際に別途チケットが必要なのかが分かりにくい状態でした。また、ブランドのストーリーもAboutページにしか掲載されていませんでした。\n\nこうした問題をたどると、共通する原因は、ブランド全体を案内する入口がないことだと分かりました。そこで、まずはその入口をつくることにしました。",
      },
    },
  },

  photo: { src: "kcdyvKxzoxQJGiWuYeJ5KSOrNU.webp", alt: "Guests in a steaming outdoor thermal pool at sunset" },

  // 03 解決策1の紹介
  overview: {
    eyebrow: "03  /  Solution 1, restructuring the entry",
    title: "Global Overview Page.",
    lead: {
      en: "The current site has no entry point for the brand.\nUsers cannot really tell there are three locations until they open a small arrow beside the logo\nor until go down to end of the page.",
      ja: "今のサイトには、ブランド全体を案内する入口がありません。\nロゴ横の小さな矢印を開くか、ページの一番下までスクロールしない限り、3つのロケーションがあることにほとんど気づけません。",
    },
    why: {
      en: "As a result, they land on one specific location without understanding the brand, the differences between locations, or the pricing.",
      ja: "そのため、ブランドの概要やロケーションごとの違い、料金などを把握できないまま、個別のロケーションページにたどり着いてしまいます。",
    },
  },

  // 元のサイトと最終デザインの比較（Global Overview）
  overviewShots: [
    { src: "dbmAHeQq4b75JwU9RtUQJTp2Y.webp", caption: "BEFORE AND AFTER  /  THE ENTRY AND THE SITE STRUCTURE" },
    { src: "Was6y9KpXfhVAE48ipwZJfok9L8.webp", caption: "BEFORE AND AFTER  /  THE GLOBAL OVERVIEW PAGE" },
    { src: "1ZIObDM8iwQdizi48305l4Ss.webp", caption: "BEFORE AND AFTER  /  PRICING AND COMPARISON TABLES" },
  ],
  overviewBlock: {
    title: "Four gaps, one page",
    num: "03",
    lead: {
      en: "The global overview page I built closes four gaps in one place:",
      ja: "新しく作成したGlobal Overviewページでは、これまで不足していた4つの情報をひとつのページにまとめました。",
    },
    items: [
      { title: { en: "Brand origin up front", ja: "ブランドの成り立ちを最初に伝える" }, body: { en: "\"Three Villages, One Spirit\" opens with the story of the first fire lit in Chelsea twenty years ago. What used to be buried in the About page is now clear the moment you land.", ja: "「Three Villages, One Spirit」というコンセプトのもと、20年前にChelseaで最初の施設が誕生したところから、ブランドのストーリーを紹介しています。これまでAboutページに掲載されていた情報を、ページを開いてすぐに目に入る位置に配置しました。" } },
      { title: { en: "All three locations from the start", ja: "3つのロケーションを一覧で紹介" }, body: { en: "Chelsea, Winnipeg, and Whitby sit side by side with a photo and a one line character for each. No arrow to open, and the differences are visible immediately.", ja: "Chelsea、Winnipeg、Whitbyを写真とそれぞれの特徴を添えて横並びにしました。メニューを開かなくても、3つのロケーションの存在と違いがひと目で分かります。" } },
      { title: { en: "Pricing in one place", ja: "料金をひと目で比較" }, body: { en: "Spa Village Access is shown side by side: Winnipeg $97, Chelsea $99, Whitby $127. What used to require visiting each location's own site can now be compared on one screen.", ja: "Spa Village Accessの料金を一覧にしました。Winnipegは$97、Chelseaは$99、Whitbyは$127。これまで各ロケーションのサイトを個別に確認する必要があった料金を、ひとつの画面で比較できます。" } },
      { title: { en: "Differences as a comparison table", ja: "施設ごとの設備を比較" }, body: { en: "Sauna Collection and Bath Collection are laid out per location with a simple yes or no mark. You can see at a glance which sauna is where. The comparison that used to mean visiting each site one by one now lives in a single table.", ja: "Sauna CollectionとBath Collectionについて、各ロケーションにある設備を表にまとめました。どのロケーションでどの設備を利用できるのかが、ひと目で分かります。これまで個別のサイトを行き来して確認していた情報を、ひとつの表で比較できるようにしました。" } },
    ],
  },

  // 04 解決策2の紹介
  booking: {
    eyebrow: "04  /  Solution 2, rebuilding the booking flow",
    title: "Booking Page.",
    lead: {
      en: "The booking flow stacked up anxiety and friction.\nThe three steps were vaguely divided, the calendar showed only one month, availability was unclear,\nand locker gender selection could only be handled by phone.",
      ja: "予約の流れには、いくつもの分かりにくい点がありました。\n3つのステップの区切りがあいまいで、カレンダーには1か月分しか表示されず、空き状況も把握しにくい状態でした。また、ロッカーに関して不安がある人は電話で問い合わせる必要がありました。",
    },
    why: {
      en: "A first time visitor could not move through it with confidence.",
      ja: "初めて利用する人にとって、安心して予約を進められる流れとはいえませんでした。",
    },
  },

  // 一番大きな変更（日付と時間）
  leadChange: {
    image: { src: "MxhtJtEIDPufQtXjyPvmF5tIio4.webp", caption: "BEFORE AND AFTER  /  CHOOSING THE DATE AND TIME" },
    title: "Lead change",
    num: "04",
    lead: {
      en: "Show availability before the user commits.",
      ja: "決める前に、空き状況が分かるようにしました。",
    },
    before: { en: "The calendar showed a single month. Booking was only allowed up to three months ahead, but that limit was never communicated. Users could not plan ahead and had no idea why later dates were unavailable.", ja: "カレンダーは1か月分しか表示されていませんでした。予約できるのは3か月先まででしたが、その制限についての説明がなく、ユーザーは先の予定を立てにくい状態でした。また、先の日付を選べない理由も分かりませんでした。" },
    after: { en: "Two months sit side by side with availability marked by color on each date. Arrival time is chosen by Morning, Afternoon, or Evening, and each slot shows how many spots are left, like \"2 left\" or \"1 left.\" The one thing users most want to know, whether a time is open, is now visible before they commit. A direct answer to Nielsen's visibility of system status.", ja: "2か月分のカレンダーを横並びで表示し、日付ごとの空き状況を色で示しました。到着時間はMorning、Afternoon、Eveningから選べ、それぞれの時間帯に「残り2枠」「残り1枠」のように空き数を表示します。予約を決める前に、希望する日や時間帯に空きがあるかを確認できるようになりました。ニールセンのユーザビリティ原則のひとつである「システムの状態を見えるようにする」に沿った改善です。" },
  },

  // そのほかの改善
  otherChanges: {
    shots: [
      { src: "11BI5yqBwyAJD4XALUQhduOzZOs.webp", caption: "BEFORE AND AFTER  /  YOUR DETAILS AND LOCKER PREFERENCE" },
      { src: "o8IIZfKAlVfB3YUmAc78xlK4Ec.webp", caption: "BEFORE AND AFTER  /  PAYMENT" },
    ],
    title: "Other improvements",
    num: "05",
    items: [
      { title: { en: "Gender neutral option", ja: "性別を問わないロッカーの選択肢" }, body: { en: "Locker selection now offers Female, Male, and Gender-Neutral, replacing the phone only process, to support non-binary and gender diverse users.\n\nWhether each site can physically offer a gender neutral space is an operational question, so this is a proposal to validate with the locations and internal teams, not a change I can confirm alone.", ja: "ロッカーの選択肢にFemale、Maleに加えてGender-Neutralを設け、電話でしか対応できなかった手続きをオンラインで完結できるようにする案を加えました。ノンバイナリーの人を含め、さまざまな性のあり方の人が利用しやすくするための提案です。\n\nただし、ジェンダーニュートラルなロッカーを実際に用意できるかどうかは、各施設の運営にも関わります。そのため、これは私だけで決められる変更ではなく、施設や社内チームとの確認が必要な提案として位置づけています。" } },
      { title: { en: "Explicit tax", ja: "税金の内訳を明示" }, body: { en: "The total now breaks out the tax as its own line. A checkout that had no tax label, and felt opaque, is now transparent.", ja: "支払い画面で、合計金額の中から税金を別の項目として表示するようにしました。これまで分かりにくかった支払い金額の内訳を、ひと目で確認できるようにしています。" } },
      { title: { en: "Steps as tabs, clear location indication", ja: "予約ステップとロケーションを常に表示" }, body: { en: "1. Your Details, 2. Personalize, 3. Payment stay visible throughout, so users always know where they are and what remains. A back control was added. Location is always visible in the top navi bar.", ja: "「1. Your Details」「2. Personalize」「3. Payment」の3つのステップを常に表示し、現在の位置と残りのステップが分かるようにしました。また、前のステップに戻れるボタンを追加し、選択したロケーション名もナビゲーションバーに常に表示するようにしました。" } },
      { title: { en: "Clear error states", ja: "エラー箇所を分かりやすく表示" }, body: { en: "Missing fields are flagged with a red outline and a message, so nothing gets overlooked.", ja: "入力が不足している項目は、赤い枠とメッセージで知らせるようにしました。どこを修正すればよいかが分かり、入力漏れにも気づきやすくなります。" } },
    ],
  },

  // 最終デザインの全画面
  final: {
    title: "The final design",
    num: "06",
    text: {
      en: "Every page of the redesign, from the Global Overview page to the three booking steps, in one view. The interactive mockup lets you click through the whole flow.",
      ja: "Global Overviewページから予約完了まで、今回 redesign したすべての画面をひとつのプロトタイプにまとめました。クリックしながら、サイト全体の構成と予約までの流れを確認できます。",
    },
    image: { src: "s35kVwTGSoWuBKO9tNP4GvQpH4.webp", caption: "FINAL DESIGN  /  ALL SCREENS" },
    link: { label: "View interactive mockup", url: "https://www.figma.com/proto/O0kw6cyl4mGXOnfbHwjSxc/Thermea-Spa-Village?page-id=0%3A1&node-id=104-867&p=f&viewport=-581%2C21%2C0.5&t=SqEVYg0IDOKquCFs-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=104%3A867" },
  },

  // 振り返り
  reflection: {
    eyebrow: "Reflection",
    title: "What a heuristic review can\nand cannot tell you.",
    lead: {
      en: "A heuristic review found real problems fast,\nbut it cannot replace testing with actual users.",
      ja: "ヒューリスティック評価によって、実際の問題を効率よく見つけることができましたが、\n実際のユーザーテストに代わるものではありません。",
    },
    why: {
      en: "The first time visitor lens caught friction that regular users overlook, though the location comparison and locker solutions still need testing to confirm they work.",
      ja: "初めてサイトを訪れる人の視点で見直したことで、普段からサイトを使っている人には気づきにくい問題も見えてきました。一方で、ロケーションの比較やロッカーの選択肢を追加する改善案が、実際のユーザーにとって使いやすいものになるかは、今後テストを通じて確かめる必要があります。",
    },
  },

  // 次のステップ（写真と並べる）
  nextSteps: {
    image: { src: "vJaAgiA4i5zNNdOiBkYcD2yUcjQ.webp", alt: "The redesigned gift page on a phone" },
    title: "Next steps",
    num: "07",
    items: [
      { title: { en: "Test" }, body: { en: "Run moderated sessions on the new booking flow.", ja: "新しい予約フローを使って、進行役を交えたユーザーテストを実施する。" } },
      { title: { en: "Refine" }, body: { en: "Push the location comparison experience further, beyond the Global Overview page.", ja: "Global Overviewページにとどまらず、ロケーション同士を比較する体験をさらに改善する。" } },
    ],
  },

  previous: "rituale",
  next: "onigiri",
};
