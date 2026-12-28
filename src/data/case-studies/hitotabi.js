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
          en: "Hitotabi is an app that books flights for a whole group trip in one place. Each traveller adds their departure city, wheelchair and meal needs from an invite link, then the organizer picks the flights and books them all at once. Pay in full, split it in half, or pay by group.",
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
          en: "You can already compare and book flights online. But none of the five services I tested can group people from different cities into one trip.",
          ja: "航空券を比べて予約することは、今のサイトでもうできます。でも、出発地のちがう人をひとつの旅行にまとめられるところは、調べた5社にはありませんでした。",
        },
      },
      {
        label: "Problem", num: "03",
        body: {
          en: "On group trips, one organizer often books everyone’s flights. But when people leave from different cities, the booking splits by city. Even if they book on their own, someone still has to line up arrival times, settle money paid upfront or help relatives who are not used to booking.",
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

  film: { label: { en: "AI promo video", ja: "AI PV" }, play: { en: "Play", ja: "再生" }, pause: { en: "Pause", ja: "停止" }, sound: { en: "Sound on", ja: "音を出す" }, mute: { en: "Sound off", ja: "音を消す" }, alt: { en: "Hitotabi AI promo video", ja: "HitotabiのAI PV" } },

  problem: {
    eyebrow: "01  /  Problem",
    title: "Three problems",
    lead: {
      en: "I chose the problems that came up in all three methods:\ndesk research, competitor analysis and interviews.",
      ja: "デスクリサーチ、競合分析、インタビュー。\n3つの手法すべてで見つかった課題を選びました。",
    },
    unit: "notes",
    items: [
      { n: "01", count: 14, title: { en: "Assistance is hard to request", ja: "サポートを頼みにくい" }, body: { en: "It is hard to find where to ask, and even after calling, people worry about what was confirmed.", ja: "予約の中で頼む場所が見つけにくく、後から電話しても、何が確定したのか不安が残ります。" } },
      { n: "02", count: 10, title: { en: "Booking for everyone, alone", ja: "一人で予約するのは大変" }, body: { en: "One organizer collects and types in everyone’s details, and checks alone who is missing.", ja: "幹事が全員の情報を一人で集めて入力し、誰の分が足りないかも自分で確かめるしかありません。" } },
      { n: "03", count: 9, title: { en: "Special meals are a hassle and a worry", ja: "特別食を頼むのは手間で不安" }, body: { en: "Asking every time is a hassle, and people worry about whether the request is possible or reaches the crew. On a long flight, this matters.", ja: "毎回伝えるのが手間なうえ、頼めるのか、乗務員に伝わっているのかも不安が残ります。長いフライトでは大切なことです。" } },
    ],
    why: {
      title: "Why I chose these problems",
      body: {
        en: ["A group trip with different cities and different assistance needs is one of the most complex cases in booking. I chose these problems to show, in this case study, how I organize that complicated flow.", "This research cannot tell how high the demand is. I found 8 voices about travelling from different cities, but 4 of them came from a search aimed at this problem."],
        ja: ["出発地も、必要なサポートもばらばらなグループ旅行は、予約の中でも特に複雑な場面です。その複雑な流れをどう整理するかをケーススタディでまとめるため、これらの課題を選びました。", "需要がどれだけ高いかは、このリサーチだけではわかりません。出発地がちがう人の悩みは8件見つかりましたが、そのうち4件は狙って探した声だからです。"],
      },
      alt: { en: "A wheelchair on a quiet beach", ja: "静かな浜辺の車椅子" },
    },
    hmw: {
      label: "How might we",
      items: [
        { en: "Book everyone’s flights together from different cities, without the hassle of booking separately?", ja: "別々に予約する面倒をなくして、\n出発地のちがうみんなの便をまとめて取るには？" },
        { en: "Make it easy to request a wheelchair or special meal within the booking too, and confirm the request got through?", ja: "車椅子や特別食を予約の中でも気軽に頼めて、\n伝わったことも確認できるようにするには？" },
      ],
    },
  },

  research: {
    eyebrow: "02  /  Research",
    count: 57,
    title: "notes across three methods",
    lead: {
      en: "A feature audit of five services, desk research with 34 online voices and three informal interviews. Every voice became a note, sorted on an affinity map.",
      ja: "5社の機能比較、オンラインの声34件のデスクリサーチ、3人へのインフォーマルなインタビュー。集めた声を付箋にして、アフィニティマップで分けました。",
    },
    matrix: {
      title: "Competitor analysis", num: "2.1",
      text: {
        en: "From ten services, I chose five that cover search only sites, booking sites, a full service airline and a low cost airline, and compared them by booking the same trip.",
        ja: "10のサービスから、検索だけのサイト、予約サイト、フルサービスの航空会社、LCCがそろうように5社を選び、同じ旅行を予約する流れで比べました。",
      },
      cols: ["Google Flights", "Trip.com", "Expedia", "ANA", "ZIPAIR", "Hitotabi"],
      own: { en: "My app concept", ja: "作っているアプリ" },
      // 2：対応、1：一部対応、0：非対応
      rows: [
        { label: { en: "Book mixed airlines at once", ja: "別の航空会社を一度に予約" }, v: [0, 2, 2, 1, 0, 2] },
        { label: { en: "Book trips with three or more cities", ja: "3都市以上を一度に予約" }, v: [1, 2, 2, 2, 0, 2] },
        { label: { en: "Group travellers from different cities", ja: "出発地がちがう人をまとめる" }, v: [0, 0, 0, 0, 0, 2], key: true },
        { label: { en: "Travellers enter their own details", ja: "各自が自分の情報を入力" }, v: [0, 0, 0, 0, 0, 2], key: true },
        { label: { en: "Assistance per passenger", ja: "乗客ごとに車椅子などを頼む" }, v: [0, 0, 1, 1, 2, 2] },
        { label: { en: "Special meals per passenger", ja: "乗客ごとに特別食を頼む" }, v: [0, 0, 0, 2, 2, 2] },
        { label: { en: "One payment for everyone", ja: "全員分を一度に払う" }, v: [0, 1, 2, 2, 2, 2] },
      ],
      states: { en: ["Not available", "Partial", "Full support"], ja: ["非対応", "一部対応", "対応"] },
      note: {
        en: "Filled: full support, lavender: partial, outline: not available. Highlighted rows: what no competitor does. Checked on each service in December 2026. The Hitotabi column shows the design goal.",
        ja: "塗り：対応、薄い紫：一部対応、線のみ：非対応。色のついた行：どの競合もできていないこと。2026年12月に各サービスで確認。Hitotabiの列は設計の目標です。",
      },
      link: { en: "See how I chose them", ja: "5社の選び方を見る" },
      // 比較表からの結論
      opportunity: { en: "Opportunity", ja: "機会" },
      gaps: [
        { title: { en: "Travellers from different cities", ja: "出発地のちがうメンバー" }, to: { en: "Put everyone in one trip", ja: "全員をひとつの旅程にまとめる" } },
        { title: { en: "Booking for everyone, alone", ja: "一人で予約するのは大変" }, to: { en: "Invite links and a status view", ja: "招待リンクと、全員の状況が見える画面" } },
        { title: { en: "Assistance inside the booking", ja: "予約の中でのサポート" }, to: { en: "Request in the flow, show the status", ja: "予約の流れの中で依頼でき、その状況が見える" } },
      ],
    },
    voices: {
      title: "Desk research and interviews", num: "2.2",
      items: [
        { source: "Desk research (Trustpilot)", tag: { en: "Assistance is hard to request", ja: "サポートを頼みにくい" }, quote: { en: "“I could not find a place to mark that I needed a wheelchair.”", ja: "「予約サイトのどこにも、車椅子が必要だと伝える場所が見つからなかった。」" } },
        { source: "Interview (P1)", tag: { en: "Booking for everyone, alone", ja: "一人で予約するのは大変" }, quote: { en: "“I want to book for my family as fast as a business trip.”", ja: "「出張と同じくらい速く、家族の分も取りたい」" } },
        { source: "Interview (P2)", tag: { en: "Special meals are a hassle and a worry", ja: "特別食を頼むのは手間で不安" }, quote: { en: "“Telling them my meal preference every time is a hassle, so I never eat the inflight meal, just fruit.”", ja: "「食事の希望を毎回伝えるのが手間。だからいつも機内食は食べない、フルーツだけ。」" } },
      ],
    },
    notes: {
      title: "Sorting the notes", num: "2.3",
      text: {
        en: "I sorted the notes into five groups (five notes fit none of them) and chose the problems found in all three methods. I left out unclear totals, because four of the five services already show the full total.",
        ja: "付箋を5つのグループに分け（5枚は未分類）、3つの手法すべてで見つかった課題を選びました。合計金額のわかりにくさは、5社中4社がすでに合計を表示しているため外しました。",
      },
      chosen: { en: "Chosen", ja: "選んだ課題" },
      link: { en: "See all 57 notes", ja: "付箋57枚を見る" }, // 中身は hitotabi-figma/ の en.json と ja.json の wall
      kinds: { en: ["Desk research", "Competitors", "Interviews"], ja: ["デスクリサーチ", "競合分析", "インタビュー"] },
      // [デスクリサーチ, 競合分析, インタビュー] の枚数
      groups: [
        { label: { en: "Assistance is hard to request", ja: "サポートを頼みにくい" }, v: [8, 3, 3], chosen: true },
        { label: { en: "Booking for everyone, alone", ja: "一人で予約するのは大変" }, v: [5, 3, 2], chosen: true },
        { label: { en: "Special meals are a hassle", ja: "特別食を頼むのは手間で不安" }, v: [5, 2, 2], chosen: true },
        { label: { en: "Hard to arrive together", ja: "グループで集合を揃えにくい" }, v: [8, 2, 0] },
        { label: { en: "Totals are hard to compare", ja: "合計金額が比べにくい" }, v: [5, 3, 1] },
        { label: { en: "Not grouped", ja: "未分類" }, v: [3, 1, 1] },
      ],
    },
    extra: {
      title: "Additional research", num: "2.4",
      text: {
        en: "I checked the work of splitting up and booking separately against public surveys and posts. These are not counted in the 57 notes.",
        ja: "手分けして別々に予約するときの手間を、公開されている調査や投稿で確かめました。付箋57枚には数えていません。",
      },
      items: [
        { big: "54", unit: "%", title: { en: "Settling money paid upfront", ja: "立て替えたお金の精算" }, body: { en: "People who paid for the group worried most about sending payment reminders. For 45%, settling up took more than a day.", ja: "グループ旅行の立て替え役がいちばん気にしていたのは、支払いを催促すること。精算に1日より長くかかる人も45%いました。" }, source: { en: "Survey by YouTrip, a travel payment company. Singapore, 1,000 people, 2026", ja: "旅行用の決済サービス YouTrip の調査。シンガポール、1,000人、2026年" }, url: "https://techcoffeehouse.com/2026/09/20/1-in-3-singaporeans-fight-over-group-travel-costs/" },
        { big: "62.2", unit: "%", title: { en: "Lining up schedules", ja: "日程を合わせる" }, body: { en: "Among trip planners in Japan, this many found scheduling stressful, and 64.9% said the same about the budget.", ja: "旅行を計画する人が、日程の調整をストレスに挙げた割合です。予算の管理は64.9%でした。" }, source: { en: "Survey by Klook, a travel booking company. 263 respondents in Japan, 2026", ja: "旅行予約サービス Klook の調査。日本の回答者263人、2026年" }, url: "https://prtimes.jp/main/html/rd/p/000000165.000029470.html" },
        { big: "1", unit: { en: "voice", ja: "件の声" }, title: { en: "Helping relatives book", ja: "慣れていない家族の手伝い" }, body: { en: "Someone booked flights for older parents who are not used to phones, and asked how to check them in too. It is one voice, so it does not show how common this is.", ja: "携帯に不慣れな高齢の両親の航空券を予約し、チェックインも代わりにしたいという質問がありました。個人の声なので、どれだけ多いかはわかりません。" }, source: { en: "One post on Yahoo! Chiebukuro, a Q&A site. Japan, 2023", ja: "Yahoo!知恵袋の投稿1件、2023年" }, url: "https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q13286543648" },
      ],
    },
  },

  personas: {
    eyebrow: "03  /  Personas and journeys",
    title: "Two people, one trip",
    lead: { en: "Three groups travel together, but there are only two roles:\nthe person who organizes and the people who are invited.\nI made one persona for each role.", ja: "旅行するのは3つのグループですが、\n役割は「まとめる人」と「招待される人」の2つです。\nそれぞれ1人ずつ、ペルソナにしました。" },
    // 3つのグループと2つの役割の関係
    groups: [
      { code: "HND", city: "TOKYO", color: "ochre", name: { en: "Tokyo group", ja: "東京グループ" }, role: { en: "Organizer: Kenta", ja: "まとめる人：健太" }, how: { en: "Books flights for Tokyo and Osaka", ja: "東京と大阪の便をまとめて予約" } },
      { code: "KIX", city: "OSAKA", color: "blue", name: { en: "Osaka group", ja: "大阪グループ" }, role: { en: "Invited: Misaki", ja: "招待される人：美咲" }, how: { en: "Adds details, and Kenta books the flights", ja: "情報を入力し、便は健太が予約" } },
      { code: "CTS", city: "SAPPORO", color: "lav", name: { en: "Sapporo group", ja: "札幌グループ" }, role: { en: "Invited: a group that books its own flights", ja: "招待される人：自分たちで予約するグループ" }, how: { en: "Shares arrival times in the same trip", ja: "到着時刻は、同じ旅行の中で共有" } },
    ],
    goals: "Goals", pains: "Pain points",
    people: [
      { img: "misaki", role: "Persona 1  /  Invited member", name: { en: "Misaki Nakamura, 35", ja: "中村 美咲、35歳" }, bio: { en: "Osaka. Flying to the wedding with family. One child has a food allergy.", ja: "大阪在住。家族で結婚式に参加。子どもに食物アレルギーがあります。" }, quote: { en: "“I worry whether my child’s meal request really reaches the airline.”", ja: "「子どもの食事の希望が、ちゃんと航空会社に届いているか心配です。」" }, goals: [{ en: "Enter my family’s details and meal myself, and see them confirmed", ja: "家族の情報と特別食を、自分で入れて確認する" }], pains: [{ en: "Not sure what the organizer needs, or where to request the meal", ja: "幹事に何を渡し、食事をどこで頼めばいいかわからない" }] },
      { img: "kenta", role: "Persona 2  /  Organizer", name: { en: "Kenta Sato, 38", ja: "佐藤 健太、38歳" }, bio: { en: "Tokyo. Booking for family from three cities. Grandfather uses a wheelchair.", ja: "東京在住。3つの都市から集まる家族の便を手配。祖父は車椅子を使います。" }, quote: { en: "“I want to tell the airline about everyone’s needs in one go.”", ja: "「それぞれの事情を、一度にまとめて伝えたい。」" }, goals: [{ en: "Bring everyone into one booking, with assistance included", ja: "全員をひとつの予約にまとめ、サポートも一緒に頼む" }], pains: [{ en: "Collecting everyone’s details alone", ja: "全員の情報を一人で集める" }, { en: "Hard to find where to ask for assistance, and unsure what was confirmed", ja: "サポートを頼む場所が見つけづらく、何が確定したか不安が残る" }] },
    ],
    journey: {
      title: "Emotional journey, both personas",
      stages: ["Plan trip", "Collect details", "Search by city", "Book separately", "Pay separately", "Request assistance", "Day of travel"],
      names: { en: ["Misaki", "Kenta"], ja: ["美咲", "健太"] },
      note: { en: "Two moments chosen from the troubles people described. The lines are my reading, not measured data.", ja: "困っている声から選んだ2つの場面。線は声をもとに描いたもので、測った数字ではありません。" },
      moments: [
        { who: { en: "Kenta, searching for flights", ja: "健太　便を探すとき" }, quote: { en: "“It is hard work to look up flights city by city and compare which ones land around the same time.”", ja: "「各都市から同じ頃に着く便を、ひとつずつ探して見比べるのが大変です。」" }, to: { en: "See everyone’s arrival times side by side", ja: "全員の到着時刻を、一度に見比べられるように" } },
        { who: { en: "Misaki, requesting a special meal", ja: "美咲　特別食を頼むとき" }, quote: { en: "“Can the booking site even take the request? And will it reach the crew?”", ja: "「予約サイトで頼めるのか、頼んでも乗務員まで届くのか心配です。」" }, to: { en: "Request it herself, and see that it got through", ja: "自分で頼んで、届いたかを見られるように" } },
      ],
      link: { en: "See the full journey map", ja: "Journey mapを見る" },
    },
  },

  cases: {
    eyebrow: "04  /  Priority scenarios",
    title: "Golden use cases",
    lead: { en: "I chose the two moments that matter most to the problems.\nEach ties to a persona.", ja: "課題に一番関わる2つの場面を選びました。\nどちらもペルソナと結びついています。" },
    isNew: { en: "Not offered by the five services I tested", ja: "調べた5社にはなかった機能" },
    items: [
      {
        code: "GUC 01", who: { en: "Kenta", ja: "健太" }, title: { en: "One trip for a family flying from three cities", ja: "3つの都市から集まる家族を、ひとつの旅行に" },
        steps: [
          { t: { en: "Set the destination and dates", ja: "行き先と日程を登録する" } },
          { t: { en: "Invite by link and set how to pay", ja: "リンクで招待し、払い方を決める" }, isNew: true },
          { t: { en: "Check that everyone is done", ja: "全員の入力が終わったか確かめる" }, isNew: true },
          { t: { en: "Choose flights from each city", ja: "各都市からの便を選ぶ" }, isNew: true },
          { t: { en: "Pay at once, split as agreed", ja: "払い方に合わせて一度に支払う" } },
          { t: { en: "See bookings and assistance status", ja: "予約とサポートの状況を見る" } },
        ],
        target: { en: "Target: one booking for the groups that book together, with arrival times for groups that book their own in the same trip.", ja: "目標：一緒に取るグループの予約は1回で済ませ、自分たちで取るグループの到着時刻も、同じ旅行の中で見られるようにします。" },
      },
      {
        code: "GUC 02", who: { en: "Misaki", ja: "美咲" }, title: { en: "Add my own details from an invite link", ja: "招待リンクから自分の情報を入れる" },
        steps: [
          { t: { en: "Open the invite link", ja: "届いた招待リンクを開く" } },
          { t: { en: "Add names, ages and who needs assistance", ja: "家族の名前、年齢、サポートの有無を入れる" }, isNew: true },
          { t: { en: "Add passport details", ja: "パスポート情報を入力する" }, isNew: true },
          { t: { en: "Choose meals", ja: "機内食を選ぶ" } },
          { t: { en: "Add assistance details and payment method", ja: "サポートの内容と支払い方法を登録する" } },
          { t: { en: "Check that the request got through", ja: "頼んだ内容が通ったか確認する" } },
        ],
        target: { en: "Target: details, requests and payment method added before flights are chosen, no passport details sent over chat.", ja: "目標：便を選ぶ前に、家族の情報と希望、支払い方法をまとめて登録し、パスポート情報をチャットで送らなくて済むようにします。" },
      },
    ],
  },

  ideation: {
    eyebrow: "05  /  Ideation",
    title: "Three turning points",
    lead: { en: "The direction of the design changed three times. The triggers were things I noticed myself and one comment from my mentor.", ja: "デザインの方向は、3回大きく変わりました。\nきっかけは、自分の気づきとメンターの一言です。" },
    first: { en: "First idea", ja: "最初の案" }, trigger: { en: "Trigger", ja: "きっかけ" },
    pivots: [
      { title: { en: "Details first, flights second", ja: "入力は、便を選ぶ前に" }, first: { en: "The organizer types in everyone’s details after choosing flights", ja: "幹事が、便を選んだ後に全員分を入力する" }, trigger: { en: "I noticed that the payment screen times out", ja: "支払い画面の時間制限に、自分で気づいた" } },
      { title: { en: "Group the trip, not the airlines", ja: "比べるより、まとめる" }, first: { en: "Comparing airlines as the main feature", ja: "航空会社の比較を主役にする" }, trigger: { en: "A comment from my mentor. Other sites already compare", ja: "メンターの一言。比較は、もうほかでできる" } },
      { title: { en: "Choose who pays, and how much", ja: "払う人と金額を選べる" }, first: { en: "The organizer pays for everyone", ja: "幹事が全員分を1人で払う" }, trigger: { en: "About ¥880,000 felt too much for one person", ja: "この金額は1人では難しいと、自分で考えた" } },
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
      forum: { en: "Large names and numbers", ja: "大きな名前と数字" }, zen: { en: "Reading text and buttons", ja: "読む文字とボタン" },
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
      text: { en: "Press the screen to try the booking flow. Start as the organizer, or as a group that was invited.", ja: "画面を押して、予約の流れを試せます。幹事としても、招待されたグループとしても始められます。" },
      hint: { en: "Not sure where to press? Tap an empty area and the buttons light up. Flights, prices and names are samples.", ja: "どこを押せるか迷ったら、画面の空いているところを押してください。押せる場所が光ります。便名、金額、人の名前は見本です。" },
      src: "/prototypes/hitotabi/index.html",
      open: { en: "Open all screens", ja: "画面の一覧と一緒に開く" },
    },
  },

  blueprint: {
    eyebrow: "07  /  Service blueprint",
    title: "How it connects",
    body: { en: "If this were built, this is how organizer and member actions would flow through the app, the booking layer, and the airlines. Open questions are marked too.", ja: "実際に作るなら、幹事とメンバーの操作が、アプリ、予約の仕組み、航空会社へどう流れるかを1枚にまとめました。まだ分からない所も書いています。" },
    link: { en: "See the full diagram", ja: "全体の図を見る" },
  },

  learnings: {
    eyebrow: "08  /  Reflection",
    title: "Learnings",
    items: [
      { title: { en: "The real demand", ja: "本当の需要" }, body: { en: "Desk research showed me where people struggle. But search for a problem and some voices will turn up. How many people share it is something I still need to ask real travellers.", ja: "デスクリサーチで、どんな場面で困るのかは見えました。でも、狙って探せば声はある程度集まります。どれだけの人が困っているかは、実際の旅行者に聞いて確かめる必要があります。" } },
      { title: { en: "The phone was not the problem", ja: "問題は、電話ではなかった" }, body: { en: "The trouble was having no other option, and information that is hard to find. So people can ask inside the booking, and the phone is still there.", ja: "困るのは、電話のほかに方法がないことと、情報が見つけにくいことでした。だから予約の中でも頼めるようにして、電話も残しました。" } },
      { title: { en: "Share the complexity", ja: "複雑さは、消すより分ける" }, body: { en: "Different cities and different needs will not go away. So I split the work: everyone enters their own details, instead of one organizer doing it all.", ja: "出発地や必要なサポートがちがうこと自体は、なくせません。幹事が一人で抱えていた入力を、それぞれが自分の分だけ入れる形に分けました。" } },
      { title: { en: "AI film works as a comp", ja: "AIの動画は、カンプとして使う" }, body: { en: "I made the launch film, people included, with AI, and learned how far it can go. It may suit backgrounds, but I see the scenes with people as a comp. For a real release, I would shoot them.", ja: "人が出る紹介動画をAIで作り、どこまでできるのかがわかって、いい勉強になりました。背景作りには向いていそうですが、人の場面はカンプと考え、実際に出すときは撮影するのがいいと思います。" } },
    ],
    next: {
      title: { en: "If this app were built", ja: "このアプリを実現するなら" },
      items: [
        { en: "Test with travellers who use assistive technology", ja: "支援技術を使う旅行者とテストする" },
        { en: "Ask real organizers how they decide who pays what", ja: "誰がいくら払うかの決め方を、実際の幹事に聞いて確かめる" },
        { en: "Check how it could work inside airline and travel booking sites", ja: "航空会社や予約サイトの中で使えるように、仕組みを確かめる" },
      ],
    },
  },

  previous: "the-row",
  next: "thermea",
};
