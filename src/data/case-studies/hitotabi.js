// Hitotabi ケーススタディの文章と画像（Figma「Aviation UX Case Study」の英語版と日本語版から）
// ・大きな見出しとラベルは、The Row のページと同じく両方の言語で英語のままです
// ・画像は public/images/hitotabi/ にあり、名前の先頭（en、ja）で言語が分かれています
// ・紹介動画は public/videos/ に hitotabi-loop-en.mp4 と hitotabi-loop-ja.mp4 を置くと、自動でページに出ます
// 文章の中の「\n」は、パソコンの画面で改行する位置です（スマホでは自然に折り返します）。

export default {
  slug: "hitotabi",
  path: "/works/hitotabi",
  title: "Hitotabi",

  hero: {
    left: { en: ["Group flight booking", "UX case study"], ja: ["グループの航空券予約", "UX Case Study"] },
    right: { en: ["Everyone’s flights,", "booked together."], ja: ["みんなの飛行機を、", "まとめて予約"] },
  },

  intro: {
    blocks: [
      {
        label: "Overview", num: "01",
        body: {
          en: "Hitotabi brings an entire group’s flights into a single booking. Through an invite link, each traveller shares their departure city, accessibility needs and dietary requirements. The organizer then selects the flights and books them together, with the cost paid in full, split in half or divided by group.",
          ja: "グループ旅行の航空券をまとめて手配できるアプリです。各自が招待リンクから出発地や車椅子・食事の希望を入力し、幹事が便を選んで一括予約。支払い方法も、全額・半額・グループ別から選べます。",
        },
        credits: {
          type: ["Concept Project"],
          year: "2026",
          location: "Toronto, Canada",
          contribution: { en: ["UX Research", "UX/UI Design", "Prototyping", "Visual Design", "AI Promo Video"], ja: ["UX Research", "UX/UI Design", "Prototyping", "Visual Design", "AI PV"] },
          team: ["Solo designer", "mentored by Kevin Gao"],
          tools: ["Figma", "Claude"],
        },
      },
      {
        label: "Context", num: "02",
        body: {
          en: "Comparing and booking flights online is already well served. Yet none of the five services I tested can bring travellers from different cities into one trip.",
          ja: "航空券を比べて予約することは、今のサイトでもうできます。でも、出発地のちがう人をひとつの旅行にまとめられるところは、調べた5社にはありませんでした。",
        },
      },
      {
        label: "Problem", num: "03",
        body: {
          en: "On group trips, one organizer often arranges flights for everyone. When travellers depart from different cities, the booking splits by city. Even when each party books separately, someone still has to coordinate arrival times, settle shared costs or assist relatives who are less familiar with booking online.",
          ja: "グループ旅行では、一人の幹事が全員分の航空券を予約することがあります。でも出発地がちがうと、予約は出発地ごとに分かれます。手分けしても、到着の時間を合わせたり、立て替えたお金を精算したり、予約に慣れていない家族を手伝ったりと、手間は残ります。",
        },
      },
    ],
  },

  // Index：概要の下と、広い画面では左の横にいつも出る。side は横に出す短い名前
  index: [
    { id: "problem", title: "Three problems", side: "Problem" },
    { id: "research", title: "Research", side: "Research" },
    { id: "personas", title: "Personas and journeys", side: "Personas" },
    { id: "cases", title: "Golden use cases", side: "Use cases" },
    { id: "ideation", title: "Ideation", side: "Ideation" },
    { id: "ui", title: "UI design", side: "UI design" },
    { id: "blueprint", title: "Service blueprint", side: "Blueprint" },
    { id: "learnings", title: "Learnings", side: "Learnings" },
  ],

  film: { label: { en: "AI promo video, draft", ja: "AI PV（ドラフト）" }, play: { en: "Play", ja: "再生" }, pause: { en: "Pause", ja: "停止" }, sound: { en: "Sound on", ja: "音を出す" }, mute: { en: "Sound off", ja: "音を消す" }, alt: { en: "Hitotabi AI promo video", ja: "HitotabiのAI PV" } },

  problem: {
    eyebrow: "01  /  Problem",
    title: "Three problems",
    lead: {
      en: "I focused on the problems that surfaced across all three methods:\ndesk research, competitor analysis and interviews.",
      ja: "デスクリサーチ、競合分析、インタビュー。\n3つの手法すべてで見つかった課題を選びました。",
    },
    unit: "notes",
    items: [
      { n: "01", count: 14, title: { en: "Accessibility requests are hard to make", ja: "サポートを頼みにくい" }, body: { en: "The option is difficult to locate, and even after a phone call, travellers remain unsure what was confirmed.", ja: "予約の中で頼む場所が見つけにくく、後から電話しても、何が確定したのか不安が残ります。" } },
      { n: "02", count: 10, title: { en: "One person books for everyone", ja: "一人で予約するのは大変" }, body: { en: "A single organizer gathers and enters everyone’s details, and tracks what is missing without any support.", ja: "幹事が全員の情報を一人で集めて入力し、誰の分が足りないかも自分で確かめるしかありません。" } },
      { n: "03", count: 9, title: { en: "Dietary requests feel uncertain", ja: "特別食を頼むのは手間で不安" }, body: { en: "Repeating the request for every trip is tiresome, and travellers cannot tell whether it is possible or has reached the crew. On a long flight, this matters.", ja: "毎回伝えるのが手間なうえ、頼めるのか、乗務員に伝わっているのかも不安が残ります。長いフライトでは大切なことです。" } },
    ],
    why: {
      title: "Why these problems, and why an app",
      body: {
        en: ["A group with different departure cities and accessibility needs is among the most complex scenarios in flight booking. I chose these problems to demonstrate how I bring clarity to an intricate flow.", "This research does not measure demand. I found eight accounts of travelling from different cities, but four came from a search aimed at this very problem.", "Ideally, this would live inside a flight search service that already works well. I shaped it as a standalone app so the case study could also present the interface, the branding and the wider experience."],
        ja: ["出発地も、必要なサポートもばらばらなグループ旅行は、予約の中でも特に複雑な場面です。その複雑な流れをどう整理するかをケーススタディでまとめるため、これらの課題を選びました。", "需要がどれだけ高いかは、このリサーチだけではわかりません。出発地がちがう人の悩みは8件見つかりましたが、そのうち4件は狙って探した声だからです。", "本来は、すでに検索がうまくできているサービスに組み込みたい機能です。今回は、UIやブランディングなどほかの領域も見せるため、独立したアプリの形にしました。"],
      },
      alt: { en: "A wheelchair on a quiet beach", ja: "静かな浜辺の車椅子" },
    },
    hmw: {
      label: "How might we",
      items: [
        { en: "Unite flights from different cities in one booking, without the burden of arranging each separately?", ja: "別々に予約する面倒をなくして、\n出発地のちがうみんなの便をまとめて取るには？" },
        { en: "Make accessibility and dietary requests effortless within the booking, with clear confirmation that they were received?", ja: "車椅子や特別食を予約の中でも気軽に頼めて、\n伝わったことも確認できるようにするには？" },
      ],
    },
  },

  research: {
    eyebrow: "02  /  Research",
    count: 57,
    title: "notes across three methods",
    lead: {
      en: "A feature audit of five services, desk research drawing on 34 online accounts, and three informal interviews. Each finding became a note, grouped through affinity mapping.",
      ja: "5社の機能比較、オンラインの声34件のデスクリサーチ、3人へのインフォーマルなインタビュー。集めた声を付箋にして、アフィニティマップで分けました。",
    },
    matrix: {
      title: "Competitor analysis", num: "2.1",
      text: {
        en: "From ten services, I selected five spanning flight search, online travel agencies, a full service airline and a low cost carrier, then evaluated each through the same trip.",
        ja: "10のサービスから、検索だけのサイト、予約サイト、フルサービスの航空会社、LCCがそろうように5社を選び、同じ旅行を予約する流れで比べました。",
      },
      cols: ["Google Flights", "Trip.com", "Expedia", "ANA", "ZIPAIR", "Hitotabi"],
      own: { en: "My concept", ja: "作っているアプリ" },
      // 2：対応、1：一部対応、0：非対応
      rows: [
        { label: { en: "Combine airlines in one booking", ja: "別の航空会社を一度に予約" }, v: [0, 2, 2, 1, 0, 2] },
        { label: { en: "Book three or more cities", ja: "3都市以上を一度に予約" }, v: [1, 2, 2, 2, 0, 2] },
        { label: { en: "Unite travellers from different cities", ja: "出発地がちがう人をまとめる" }, v: [0, 0, 0, 0, 0, 2], key: true },
        { label: { en: "Travellers enter their own details", ja: "各自が自分の情報を入力" }, v: [0, 0, 0, 0, 0, 2], key: true },
        { label: { en: "Accessibility requests per passenger", ja: "乗客ごとに車椅子などを頼む" }, v: [0, 0, 1, 1, 2, 2] },
        { label: { en: "Dietary requests per passenger", ja: "乗客ごとに特別食を頼む" }, v: [0, 0, 0, 2, 2, 2] },
        { label: { en: "Single payment for the group", ja: "全員分を一度に払う" }, v: [0, 1, 2, 2, 2, 2] },
      ],
      states: { en: ["Not available", "Partial", "Full support"], ja: ["非対応", "一部対応", "対応"] },
      note: {
        en: "Filled: full support. Lavender: partial. Outline: not available. Highlighted rows are not offered by any competitor. Reviewed on each service in December 2026. The Hitotabi column represents the design goal.",
        ja: "塗り：対応、薄い紫：一部対応、線のみ：非対応。色のついた行：どの競合もできていないこと。2026年12月に各サービスで確認。Hitotabiの列は設計の目標です。",
      },
      link: { en: "View the selection criteria", ja: "5社の選び方を見る" },
      // 比較表からの結論
      opportunity: { en: "Opportunity", ja: "機会" },
      gaps: [
        { title: { en: "Different departure cities", ja: "出発地のちがうメンバー" }, to: { en: "Unite everyone in one itinerary", ja: "全員をひとつの旅程にまとめる" } },
        { title: { en: "One person books for everyone", ja: "一人で予約するのは大変" }, to: { en: "Invite links with a shared status view", ja: "招待リンクと、全員の状況が見える画面" } },
        { title: { en: "Accessibility within the booking", ja: "予約の中でのサポート" }, to: { en: "Requests in the flow, with visible status", ja: "予約の流れの中で依頼でき、その状況が見える" } },
      ],
    },
    voices: {
      title: "Desk research and interviews", num: "2.2",
      items: [
        { source: "Desk research (Trustpilot)", tag: { en: "Accessibility requests are hard to make", ja: "サポートを頼みにくい" }, quote: { en: "“I could not find a place to mark that I needed a wheelchair.”", ja: "「予約サイトのどこにも、車椅子が必要だと伝える場所が見つからなかった。」" } },
        { source: "Interview (P1)", tag: { en: "One person books for everyone", ja: "一人で予約するのは大変" }, quote: { en: "“I want to book for my family as fast as a business trip.”", ja: "「出張と同じくらい速く、家族の分も取りたい」" } },
        { source: "Interview (P2)", tag: { en: "Dietary requests feel uncertain", ja: "特別食を頼むのは手間で不安" }, quote: { en: "“Telling them my meal preference every time is a hassle, so I never eat the inflight meal, just fruit.”", ja: "「食事の希望を毎回伝えるのが手間。だからいつも機内食は食べない、フルーツだけ。」" } },
      ],
    },
    notes: {
      title: "Sorting the notes", num: "2.3",
      text: {
        en: "I grouped the notes into five themes, with five left unassigned, and prioritized the problems present in all three methods. Unclear pricing was set aside, as four of the five services already display the full total.",
        ja: "付箋を5つのグループに分け（5枚は未分類）、3つの手法すべてで見つかった課題を選びました。合計金額のわかりにくさは、5社中4社がすでに合計を表示しているため外しました。",
      },
      chosen: { en: "Prioritized", ja: "選んだ課題" },
      // 付箋の窓の見出し（英語）を、本文の言葉にそろえる
      wallTitles: { "Assistance is hard to request": "Accessibility requests are hard to make", "Booking for everyone, alone": "One person books for everyone", "Special meals are a hassle and a worry": "Dietary requests feel uncertain", "Hard to arrive together": "Arrivals are difficult to align", "Totals are hard to compare": "Totals are difficult to compare", "Not grouped": "Unassigned" },
      link: { en: "View all 57 notes", ja: "付箋57枚を見る" }, // 中身は hitotabi-figma/ の en.json と ja.json の wall
      kinds: { en: ["Desk research", "Competitors", "Interviews"], ja: ["デスクリサーチ", "競合分析", "インタビュー"] },
      // [デスクリサーチ, 競合分析, インタビュー] の枚数
      groups: [
        { label: { en: "Accessibility requests are hard to make", ja: "サポートを頼みにくい" }, v: [8, 3, 3], chosen: true },
        { label: { en: "One person books for everyone", ja: "一人で予約するのは大変" }, v: [5, 3, 2], chosen: true },
        { label: { en: "Dietary requests feel uncertain", ja: "特別食を頼むのは手間で不安" }, v: [5, 2, 2], chosen: true },
        { label: { en: "Arrivals are difficult to align", ja: "グループで集合を揃えにくい" }, v: [8, 2, 0] },
        { label: { en: "Totals are difficult to compare", ja: "合計金額が比べにくい" }, v: [5, 3, 1] },
        { label: { en: "Unassigned", ja: "未分類" }, v: [3, 1, 1] },
      ],
    },
    extra: {
      title: "Additional research", num: "2.4",
      text: {
        en: "I examined the effort of booking separately through published surveys and posts. These findings are not included in the 57 notes.",
        ja: "手分けして別々に予約するときの手間を、公開されている調査や投稿で確かめました。付箋57枚には数えていません。",
      },
      items: [
        { big: "54", unit: "%", title: { en: "Settling shared costs", ja: "立て替えたお金の精算" }, body: { en: "Sending payment reminders was the leading concern among those who paid for the group. For 45%, settling expenses took more than a day.", ja: "グループ旅行の立て替え役がいちばん気にしていたのは、支払いを催促すること。精算に1日より長くかかる人も45%いました。" }, source: { en: "Survey by YouTrip, a travel payment company. Singapore, 1,000 people, 2026", ja: "旅行用の決済サービス YouTrip の調査。シンガポール、1,000人、2026年" }, url: "https://techcoffeehouse.com/2026/09/20/1-in-3-singaporeans-fight-over-group-travel-costs/" },
        { big: "62.2", unit: "%", title: { en: "Coordinating schedules", ja: "日程を合わせる" }, body: { en: "The share of trip planners in Japan who found scheduling stressful. For budgeting, it was 64.9%.", ja: "旅行を計画する人が、日程の調整をストレスに挙げた割合です。予算の管理は64.9%でした。" }, source: { en: "Survey by Klook, a travel booking company. 263 respondents in Japan, 2026", ja: "旅行予約サービス Klook の調査。日本の回答者263人、2026年" }, url: "https://prtimes.jp/main/html/rd/p/000000165.000029470.html" },
        { big: "1", unit: { en: "voice", ja: "件の声" }, title: { en: "Assisting relatives", ja: "慣れていない家族の手伝い" }, body: { en: "One person booked flights for older parents unfamiliar with smartphones and asked how to check in on their behalf. As a single account, it does not indicate how common this is.", ja: "携帯に不慣れな高齢の両親の航空券を予約し、チェックインも代わりにしたいという質問がありました。個人の声なので、どれだけ多いかはわかりません。" }, source: { en: "One post on Yahoo! Chiebukuro, a Q&A site. Japan, 2023", ja: "Yahoo!知恵袋の投稿1件、2023年" }, url: "https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q13286543648" },
      ],
    },
  },

  personas: {
    eyebrow: "03  /  Personas and journeys",
    title: "Two people, one trip",
    lead: { en: "Three groups share the journey, yet there are only two roles:\nthe organizer and the invited traveller.\nI created one persona for each.", ja: "旅行するのは3つのグループですが、\n役割は「まとめる人」と「招待される人」の2つです。\nそれぞれ1人ずつ、ペルソナにしました。" },
    // 3つのグループと2つの役割の関係
    groups: [
      { code: "HND", city: "TOKYO", color: "ochre", name: { en: "Tokyo group", ja: "東京グループ" }, role: { en: "Organizer: Kenta", ja: "まとめる人：健太" }, how: { en: "Arranges flights for Tokyo and Osaka", ja: "東京と大阪の便をまとめて予約" } },
      { code: "KIX", city: "OSAKA", color: "blue", name: { en: "Osaka group", ja: "大阪グループ" }, role: { en: "Invited traveller: Misaki", ja: "招待される人：美咲" }, how: { en: "Provides details, while Kenta books the flights", ja: "情報を入力し、便は健太が予約" } },
      { code: "CTS", city: "SAPPORO", color: "lav", name: { en: "Sapporo group", ja: "札幌グループ" }, role: { en: "Invited travellers who book independently", ja: "招待される人：自分たちで予約するグループ" }, how: { en: "Arrival times shared within the same trip", ja: "到着時刻は、同じ旅行の中で共有" } },
    ],
    goals: "Goals", pains: "Pain points",
    people: [
      { img: "misaki", role: "Persona 1  /  Invited member", name: { en: "Misaki Nakamura, 35", ja: "中村 美咲、35歳" }, bio: { en: "Based in Osaka. Attending the wedding with family. Her child has a food allergy.", ja: "大阪在住。家族で結婚式に参加。子どもに食物アレルギーがあります。" }, quote: { en: "“I worry whether my child’s dietary request truly reaches the airline.”", ja: "「子どもの食事の希望が、ちゃんと航空会社に届いているか心配です。」" }, goals: [{ en: "Enter her family’s details and dietary requirements herself, and see them confirmed", ja: "家族の情報と特別食を、自分で入れて確認する" }], pains: [{ en: "Unsure what the organizer needs, or where to submit a dietary request", ja: "幹事に何を渡し、食事をどこで頼めばいいかわからない" }] },
      { img: "kenta", role: "Persona 2  /  Organizer", name: { en: "Kenta Sato, 38", ja: "佐藤 健太、38歳" }, bio: { en: "Based in Tokyo. Arranging flights for family in three cities. His grandfather requires wheelchair assistance.", ja: "東京在住。3つの都市から集まる家族の便を手配。祖父は車椅子を使います。" }, quote: { en: "“I want to communicate everyone’s needs to the airline at once.”", ja: "「それぞれの事情を、一度にまとめて伝えたい。」" }, goals: [{ en: "Unite everyone in one booking, with accessibility requests included", ja: "全員をひとつの予約にまとめ、サポートも一緒に頼む" }], pains: [{ en: "Gathering everyone’s details alone", ja: "全員の情報を一人で集める" }, { en: "Assistance options are difficult to find, and confirmation is unclear", ja: "サポートを頼む場所が見つけづらく、何が確定したか不安が残る" }] },
    ],
    journey: {
      title: "Emotional journey, both personas",
      stages: ["Plan trip", "Collect details", "Search by city", "Book separately", "Pay separately", "Request assistance", "Day of travel"],
      names: { en: ["Misaki", "Kenta"], ja: ["美咲", "健太"] },
      note: { en: "Two moments drawn from the difficulties travellers described. The curves are my interpretation, not measured data.", ja: "困っている声から選んだ2つの場面。線は声をもとに描いたもので、測った数字ではありません。" },
      moments: [
        { who: { en: "Kenta, searching for flights", ja: "健太　便を探すとき" }, quote: { en: "“Searching city by city for flights that land around the same time is exhausting.”", ja: "「各都市から同じ頃に着く便を、ひとつずつ探して見比べるのが大変です。」" }, to: { en: "Compare every arrival time side by side", ja: "全員の到着時刻を、一度に見比べられるように" } },
        { who: { en: "Misaki, making a dietary request", ja: "美咲　特別食を頼むとき" }, quote: { en: "“Can the booking site accept this request? And will it reach the crew?”", ja: "「予約サイトで頼めるのか、頼んでも乗務員まで届くのか心配です。」" }, to: { en: "Submit it herself, and see that it was received", ja: "自分で頼んで、届いたかを見られるように" } },
      ],
      link: { en: "View the full journey map", ja: "Journey mapを見る" },
    },
  },

  cases: {
    eyebrow: "04  /  Priority scenarios",
    title: "Golden use cases",
    lead: { en: "I selected the two scenarios most central to the problems,\neach grounded in a persona.", ja: "課題に一番関わる2つの場面を選びました。\nどちらもペルソナと結びついています。" },
    isNew: { en: "Not offered by the five services I tested", ja: "調べた5社にはなかった機能" },
    items: [
      {
        code: "GUC 01", who: { en: "Kenta", ja: "健太" }, title: { en: "One trip for a family departing from three cities", ja: "3つの都市から集まる家族を、ひとつの旅行に" },
        steps: [
          { t: { en: "Set the destination and dates", ja: "行き先と日程を登録する" } },
          { t: { en: "Invite by link and define the payment split", ja: "リンクで招待し、払い方を決める" }, isNew: true },
          { t: { en: "Confirm that every group is complete", ja: "全員の入力が終わったか確かめる" }, isNew: true },
          { t: { en: "Select flights from each city", ja: "各都市からの便を選ぶ" }, isNew: true },
          { t: { en: "Pay once, split as agreed", ja: "払い方に合わせて一度に支払う" } },
          { t: { en: "Review bookings and request status", ja: "予約とサポートの状況を見る" } },
        ],
        target: { en: "Goal: a single booking for groups travelling together, with independently booked arrivals visible in the same trip.", ja: "目標：一緒に取るグループの予約は1回で済ませ、自分たちで取るグループの到着時刻も、同じ旅行の中で見られるようにします。" },
      },
      {
        code: "GUC 02", who: { en: "Misaki", ja: "美咲" }, title: { en: "Share family details through an invite link", ja: "招待リンクから自分の情報を入れる" },
        steps: [
          { t: { en: "Open the invite link", ja: "届いた招待リンクを開く" } },
          { t: { en: "Add names, ages and accessibility needs", ja: "家族の名前、年齢、サポートの有無を入れる" }, isNew: true },
          { t: { en: "Add passport details", ja: "パスポート情報を入力する" }, isNew: true },
          { t: { en: "Select meals and dietary requirements", ja: "機内食を選ぶ" } },
          { t: { en: "Specify assistance and payment method", ja: "サポートの内容と支払い方法を登録する" } },
          { t: { en: "Confirm that requests were received", ja: "頼んだ内容が通ったか確認する" } },
        ],
        target: { en: "Goal: details, requests and payment method in place before flights are selected, with no passport information sent over chat.", ja: "目標：便を選ぶ前に、家族の情報と希望、支払い方法をまとめて登録し、パスポート情報をチャットで送らなくて済むようにします。" },
      },
    ],
  },

  ideation: {
    eyebrow: "05  /  Ideation",
    title: "Three turning points",
    lead: { en: "The design changed direction three times, prompted by my own observations and one remark from my mentor.", ja: "デザインの方向は、3回大きく変わりました。\nきっかけは、自分の気づきとメンターの一言です。" },
    first: { en: "Initial concept", ja: "最初の案" }, trigger: { en: "Catalyst", ja: "きっかけ" },
    pivots: [
      { title: { en: "Details first, flights second", ja: "入力は、便を選ぶ前に" }, first: { en: "The organizer enters everyone’s details after selecting flights", ja: "幹事が、便を選んだ後に全員分を入力する" }, trigger: { en: "I realized that the payment screen times out", ja: "支払い画面の時間制限に、自分で気づいた" } },
      { title: { en: "Unite the trip, not the airlines", ja: "比べるより、まとめる" }, first: { en: "Airline comparison as the central feature", ja: "航空会社の比較を主役にする" }, trigger: { en: "My mentor’s remark that other sites already compare", ja: "メンターの一言。比較は、もうほかでできる" } },
      { title: { en: "Choose who pays, and how much", ja: "払う人と金額を選べる" }, first: { en: "The organizer pays for everyone", ja: "幹事が全員分を1人で払う" }, trigger: { en: "About ¥880,000 is a heavy burden for one person", ja: "この金額は1人では難しいと、自分で考えた" } },
    ],
    wire: { title: "Wireframes", num: "5.1", alt: { en: "Wireframe flow from the invite link to the finished booking, with branches for groups that book their own flights", ja: "招待リンクから予約の完了までのワイヤーフレーム。便を自分たちで予約するグループの分かれ道もある" } },
  },

  ui: {
    eyebrow: "06  /  User interface",
    title: "UI design",
    // デザインの原則。絵は画面の部品を組んだもの（Hitotabi.astro）
    principles: {
      title: "Design principles", num: "6.1",
      items: [
        { label: "Simplicity", title: { en: "One booking, your way to pay", ja: "予約はひとつ、払い方は自由" } },
        { label: "Inclusion", title: { en: "See where each request stands", ja: "頼んだことの状況が見える" } },
        { label: "Clarity", title: { en: "Show progress, not personal information", ja: "個人情報は見せず、進み具合だけ" } },
      ],
      parts: {
        groups: [["HND", { en: "Tokyo group", ja: "東京グループ" }], ["KIX", { en: "Osaka group", ja: "大阪グループ" }]],
        people: { en: "3 people", ja: "3人" }, confirmed: { en: "Confirmed", ja: "確定" },
        total: { en: "Flights and seats", ja: "合計　便と座席" }, pay: { en: "Payment", ja: "支払いへ" },
        payers: [["KENTA", { en: "Tokyo and half of Osaka", ja: "東京の3人分と、大阪の半分" }, "¥616,000"], ["MISAKI", { en: "Rest of Osaka", ja: "大阪の残り" }, "¥262,000"]],
        chair: { en: ["Wheelchair, ISAO", "From the airport to the seat"], ja: ["ISAOさんの車椅子", "空港から座席まで"] },
        meal: { en: ["Meal for RYO", "No peanuts, sesame"], ja: ["RYOさんの対応食", "ピーナッツ、ごまを除く"] },
        requested: { en: "Requested", ja: "申請中" }, done: { en: "Done", ja: "完了" }, todo: { en: "To do", ja: "未入力" },
        contact: { en: "Contact", ja: "代表" },
      },
    },
    logo: { title: "Logo", num: "6.2" },
    type: {
      title: "Colors and typography", num: "6.3",
      forum: { en: "Display names and numerals", ja: "大きな名前と数字" }, zen: { en: "Body text and buttons", ja: "読む文字とボタン" },
      sizes: [
        { k: "Title", px: 84, s: { en: "Osaka", ja: "Osaka" }, f: "forum" },
        { k: "Airport, time", px: 44, s: { en: "HND 21:30", ja: "HND 21:30" }, f: "forum" },
        { k: "Heading", px: 18, s: { en: "Osaka to Honolulu", ja: "大阪からホノルル" }, f: "zen", w: 500 },
        { k: "Body", px: 14, s: { en: "Compare arrival times", ja: "全員の到着時刻を見比べる" }, f: "zen", w: 400 },
      ],
      swatches: [["Linen", "#EEECE6"], ["Plum", "#301728"], ["Ochre", "#E6D190"], ["Sky", "#BDD3E2"], ["Lavender", "#D1CDE6"], ["Yellow", "#FBFA78"]],
    },
    tryIt: {
      title: "Try it.", num: "6.4",
      text: { en: "Explore the booking flow directly on screen, as the organizer or as an invited group.", ja: "画面を押して、予約の流れを試せます。幹事としても、招待されたグループとしても始められます。" },
      hint: { en: "Tap any empty area to reveal the interactive elements. Flights, prices and names are samples.", ja: "どこを押せるか迷ったら、画面の空いているところを押してください。押せる場所が光ります。便名、金額、人の名前は見本です。" },
      src: "/prototypes/hitotabi/index.html",
      open: { en: "View all screens", ja: "画面の一覧と一緒に開く" },
    },
  },

  blueprint: {
    eyebrow: "07  /  Service blueprint",
    title: "How it connects",
    body: { en: "A view of how organizer and traveller actions would move through the app, the booking layer and the airlines if this were built. Open questions are also noted.", ja: "実際に作るなら、幹事とメンバーの操作が、アプリ、予約の仕組み、航空会社へどう流れるかを1枚にまとめました。まだ分からない所も書いています。" },
    link: { en: "View the full diagram", ja: "全体の図を見る" },
  },

  learnings: {
    eyebrow: "08  /  Reflection",
    title: "Learnings",
    items: [
      { title: { en: "Validating demand", ja: "本当の需要" }, body: { en: "Desk research revealed where travellers struggle, yet a targeted search will always surface some evidence. How widely the problem is shared still needs to be validated with real travellers.", ja: "デスクリサーチで、どんな場面で困るのかは見えました。でも、狙って探せば声はある程度集まります。どれだけの人が困っているかは、実際の旅行者に聞いて確かめる必要があります。" } },
      { title: { en: "The phone was never the problem", ja: "問題は、電話ではなかった" }, body: { en: "The real issues were the lack of an alternative and information that is difficult to find. Requests can now be made within the booking, while the phone remains available.", ja: "困るのは、電話のほかに方法がないことと、情報が見つけにくいことでした。だから予約の中でも頼めるようにして、電話も残しました。" } },
      { title: { en: "Distribute the complexity", ja: "複雑さは、消すより分ける" }, body: { en: "Different cities and individual needs cannot be designed away. Instead, I distributed the effort, so each traveller enters their own details rather than leaving everything to one organizer.", ja: "出発地や必要なサポートがちがうこと自体は、なくせません。幹事が一人で抱えていた入力を、それぞれが自分の分だけ入れる形に分けました。" } },
      { title: { en: "AI video as a draft", ja: "AIの動画は、カンプとして使う" }, body: { en: "I created the promo video entirely with AI, including its people, and learned where the technology excels and where it falls short. It may suit backgrounds, but I consider the scenes with people a draft. For a real release, I would film them.", ja: "人が出る紹介動画をAIで作り、どこまでできるのかがわかって、いい勉強になりました。背景作りには向いていそうですが、人の場面はカンプと考え、実際に出すときは撮影するのがいいと思います。" } },
    ],
    next: {
      title: { en: "Bringing it to life", ja: "このアプリを実現するなら" },
      items: [
        { en: "Conduct usability testing with travellers who use assistive technology", ja: "支援技術を使う旅行者とテストする" },
        { en: "Interview organizers about how they divide costs", ja: "誰がいくら払うかの決め方を、実際の幹事に聞いて確かめる" },
        { en: "Explore integration with airlines and travel booking platforms", ja: "航空会社や予約サイトの中で使えるように、仕組みを確かめる" },
      ],
    },
  },

  previous: "the-row",
  next: "thermea",
};
