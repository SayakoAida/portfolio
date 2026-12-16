// Thermea Spa Village ケーススタディの文章と画像（Framer のページと同じ内容）
// 日本語版で日本語にするのは本文の文章（background、body、items の body）だけです。
// 小見出しや見出しは en だけ書けば、日本語版にも英語のまま表示されます。日本語訳はたたき台です。

export default {
  slug: "thermea",
  path: "/works/thermea-spa",
  hero: "Ir6Ka0n4zXbnV8TcA3gKylI6ggg.webp",
  heroMobile: "3NywHeWDkbhrF9wHhz6CEGHVIA.webp",
  infoImage: "vJaAgiA4i5zNNdOiBkYcD2yUcjQ.webp",

  title: "Thermea Spa Village",
  type: { en: ["Self-Initiated Project", "Heuristic Evaluation"] },
  year: "2025 - 2026 (7 Weeks)",
  location: { en: "Toronto, CA" },
  background: {
    en: "Thermea Spa Village is a Canadian thermal spa with locations in Chelsea, Winnipeg, and Whitby. Tracing the friction in the booking flow led to the root cause: the brand had no clear entry point. So I built a Global Overview page as that entry, then rebuilt the booking flow it leads into.",
    ja: "Thermea Spa Village は、Chelsea、Winnipeg、Whitby に施設を持つカナダの温浴スパです。予約の流れのつまずきをたどっていくと、ブランドにはっきりとした入り口がないという根本の原因にたどり着きました。そこで入り口となる Global Overview ページを作り、その先につながる予約の流れを作り直しました。",
  },
  contribution: { en: ["Heuristic Evaluation", "Site Mapping", "Prototyping"] },
  team: { en: ["Solo Designer", "Collaborator: AI (Claude & Gemini)"] },

  sections: [
    {
      type: "panel",
      rows: ["kcdyvKxzoxQJGiWuYeJ5KSOrNU.webp"],
      columns: [
        { groups: [{
          eyebrow: { en: "The Problem" },
          heading: { en: "Confused as a customer" },
          body: {
            en: "Thermea Spa Village is a Canadian thermal spa with locations in Chelsea, Winnipeg, and Whitby. I found the site while looking for a spa for a special occasion, and it was hard to navigate.\n\nI used that experience as the starting point for a heuristic evaluation. Following the friction back from the booking screen, the real problem sat earlier than the booking itself: understanding and comparing the offerings, ticket pricing, or their locations was not easy.",
            ja: "Thermea Spa Village は、Chelsea、Winnipeg、Whitby に施設を持つカナダの温浴スパです。特別な日のためのスパを探していてこのサイトを見つけましたが、どこに何があるのか分かりにくいと感じました。\n\nその体験を出発点に、ヒューリスティック評価を行いました。予約画面からつまずきをさかのぼっていくと、本当の問題は予約そのものより前にありました。サービスの内容、チケットの料金、施設の場所を理解して比べることが簡単ではなかったのです。",
          },
        }] },
        { groups: [{
          eyebrow: { en: "Goal" },
          heading: { en: "Introduce a brand overview page and streamline booking journey" },
          body: {
            en: "Clarify the brand's entry point and streamline the path to booking. That meant cutting redundancy, improving hierarchy, and giving first-time visitors enough context to decide with confidence.",
            ja: "ブランドの入り口をはっきりさせ、予約までの道のりをすっきりさせること。そのために、重複をなくし、情報の優先順位を整え、初めて訪れた人が安心して決められるだけの情報を届けることを目指しました。",
          },
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["VHgcHQuKj31vqfwxheVodpe3Pe0.webp", ["t0iNWU3xhdfOVcGt3qUyJwto.webp", "UNMp7gEQUutEcIxRFLAYixvlgY.webp"]],
      columns: [
        { groups: [{
          eyebrow: { en: "Evaluation" },
          heading: { en: "The approach" },
          body: {
            en: "I reviewed the site as a first-time visitor - Navigation, Home, Gift, and Booking pages - measured against Nielsen's 10 Usability Heuristics and WCAG 2.1, to find root causes rather than rely on my own reaction.\n\n(Selected closed-up screenshots: Navigation & Booking)\n\nAs a solo project, I used AI to estimate build complexity and flag technical limits, so the E1 to E5 scores reflect a realistic team process. On a real team, these would be confirmed with stakeholders.",
            ja: "初めて訪れる人の目線で、ナビゲーション、ホーム、ギフト、予約の各ページを見直しました。自分の感じ方に頼るのではなく根本の原因を見つけるため、ニールセンの10のユーザビリティ原則と WCAG 2.1 を基準にしました。\n\n（ナビゲーションと予約の画面を一部拡大して掲載）\n\n1人で進めたプロジェクトなので、作る手間の見積もりや技術的な制約の確認には AI を使い、E1 から E5 の評価が実際のチームでの進め方に近くなるようにしました。実際のチームであれば、これらは関係者と確認して決めるものです。",
          },
        }] },
        { groups: [], button: { label: { en: "View Full Evaluation" }, url: "https://www.dropbox.com/scl/fi/0psc7yuzklcuctyq0qj5l/Thermea-Spa-Village.pdf?rlkey=952t1jy0wsvxpwn1mrrehn75v&st=zefj9ob0&dl=0" } },
      ],
    },
    {
      type: "panel",
      rows: ["TbycZh6iHCI27WlleatYtDHdjPE.webp"],
      columns: [
        { groups: [{
          eyebrow: { en: "Evaluation" },
          heading: { en: "Mapping the current state" },
          body: {
            en: "Before proposing changes, I mapped the existing site structure to see where the confusion came from. The same content repeats across the tree: Explore Spa Village, Thermal Experience, and Village Rituals each appear in several places (marked in purple). That redundancy is the structural source of the maze the user feels",
            ja: "改善案を出す前に、今のサイトの構造を図にして、分かりにくさがどこから来ているのかを確かめました。同じ内容がツリーのあちこちにくり返し出てきます。Explore Spa Village、Thermal Experience、Village Rituals は、それぞれ何か所にも出てきます（紫の印の部分）。この重複こそが、ユーザーが迷路のように感じる構造上の原因です。",
          },
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["vqXzMlVWRMPUKt8iGtQvNSx060.webp"],
      columns: [
        { groups: [{
          eyebrow: { en: "Priority" },
          heading: { en: "Opportunity matrix" },
          body: {
            en: "I grouped the findings into themes and plotted each by user impact and effort to build. The closer to the top left, the higher the impact for the lower the effort, so that quadrant is where I started. The matrix shows how I decided what to tackle first.",
            ja: "見つかった問題をテーマごとにまとめ、ユーザーへの影響の大きさと作る手間で配置しました。左上に近いほど、少ない手間で大きな効果が出るので、そこから取りかかりました。このマトリクスが、何から手をつけるかを決めた過程です。",
          },
          items: [
            { title: { en: "Do first" }, body: { en: "1 - Fix contrast that fails WCAG\n2 - Clarify vague labels and terminology\n3 - Show the current location at every step\n4 - Spell out what the ticket and price include\n5 - A consistent icons", ja: "1 - WCAG を満たしていないコントラストを直す\n2 - あいまいなラベルや用語を分かりやすくする\n3 - どのステップでも今の施設を表示する\n4 - チケットと料金に何が含まれるかをはっきり書く\n5 - アイコンをそろえる" } },
            { title: { en: "Major projects" }, body: { en: "6 - Global Overview page\n7 - Rebuilt booking form\n8 - Inclusive locker and gender options", ja: "6 - Global Overview ページ\n7 - 予約フォームの作り直し\n8 - 誰でも使えるロッカーと性別の選択肢" } },
            { title: { en: "Quick wins / Lower priority" }, body: { en: "9 - Missing nav categories (Dining etc)\n10 - Media quality", ja: "9 - ナビにない項目（Dining など）\n10 - 写真や動画の質" } },
          ],
        }] },
        { groups: [{
          eyebrow: { en: "Priority" },
          heading: { en: "What the matrix made clear" },
          body: {
            en: "One problem showed up everywhere: location. You cannot compare the three sites on the home page, the booking flow shows it in an odd spot, and the confirmation screen drops it.\n\nPricing was just as unclear: you could not tell what a ticket included, or whether a massage needed one at all. And the brand story lived only on the About page.\n\nAll of it traced back to one missing entry point. That is what I set out to fix.",
            ja: "どこにでも出てくる問題がひとつありました。施設の場所です。ホームでは3つの施設を比べられず、予約の流れでは分かりにくい位置に表示され、確認画面では消えてしまいます。\n\n料金も同じくらい分かりにくく、チケットに何が含まれるのか、マッサージにチケットが必要なのかも分かりませんでした。ブランドの物語も About ページにしかありませんでした。\n\nこれらはすべて、入り口がないというひとつの原因につながっていました。そこを解決することにしました。",
          },
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["dbmAHeQq4b75JwU9RtUQJTp2Y.webp", ["Was6y9KpXfhVAE48ipwZJfok9L8.webp", "1ZIObDM8iwQdizi48305l4Ss.webp"]],
      columns: [
        { groups: [{
          eyebrow: { en: "Solution 1: Restructuring the entry" },
          heading: { en: "Global Overview Page" },
          body: {
            en: "The current site has no entry point for the brand. Users cannot really tell there are three locations until they open a small arrow beside the logo or until go down to end of the page. As a result, they land on one specific location without understanding the brand, the differences between locations, or the pricing.",
            ja: "今のサイトには、ブランドの入り口がありません。ロゴの横の小さな矢印を開くか、ページの一番下まで行かないと、施設が3つあることがほとんど分かりません。その結果、ブランドのことも、施設ごとの違いも、料金も分からないまま、ひとつの施設のページにたどり着いてしまいます。",
          },
        }] },
        { groups: [{
          eyebrow: { en: "Goal" },
          heading: { en: "The global overview page I built closes four gaps in one place:" },
          items: [
            { title: { en: "Brand origin up front" }, body: { en: "\"Three Villages, One Spirit\" opens with the story of the first fire lit in Chelsea twenty years ago. What used to be buried in the About page is now clear the moment you land.", ja: "「Three Villages, One Spirit」は、20年前に Chelsea で最初の火がともされた物語から始まります。About ページに埋もれていた内容が、ページを開いた瞬間に伝わるようになりました。" } },
            { title: { en: "All three locations from the start" }, body: { en: "Chelsea, Winnipeg, and Whitby sit side by side with a photo and a one line character for each. No arrow to open, and the differences are visible immediately.", ja: "Chelsea、Winnipeg、Whitby を写真とひとことの特徴つきで横に並べました。矢印を開く必要はなく、違いがすぐに分かります。" } },
            { title: { en: "Pricing in one place" }, body: { en: "Spa Village Access is shown side by side: Winnipeg $97, Chelsea $99, Whitby $127. What used to require visiting each location's own site can now be compared on one screen.", ja: "Spa Village Access の料金を並べて表示しました。Winnipeg $97、Chelsea $99、Whitby $127。これまで施設ごとのサイトを見に行く必要があったものが、ひとつの画面で比べられます。" } },
            { title: { en: "Differences as a comparison table" }, body: { en: "Sauna Collection and Bath Collection are laid out per location with a simple yes or no mark. You can see at a glance which sauna is where. The comparison that used to mean visiting each site one by one now lives in a single table.", ja: "Sauna Collection と Bath Collection を、施設ごとにあるかないかのシンプルな印で並べました。どのサウナがどこにあるのかがひと目で分かります。施設ごとのサイトをひとつずつ見て比べていたものが、ひとつの表にまとまりました。" } },
          ],
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["11BI5yqBwyAJD4XALUQhduOzZOs.webp", ["MxhtJtEIDPufQtXjyPvmF5tIio4.webp", "o8IIZfKAlVfB3YUmAc78xlK4Ec.webp"]],
      columns: [
        { groups: [
          {
            eyebrow: { en: "Solution 2: Rebuilding the booking flow" },
            heading: { en: "Booking Page" },
            body: {
              en: "The booking flow stacked up anxiety and friction. The three steps were vaguely divided, the calendar showed only one month, availability was unclear, and locker gender selection could only be handled by phone. A first time visitor could not move through it with confidence.",
              ja: "予約の流れには、不安とつまずきが積み重なっていました。3つのステップの区切りがあいまいで、カレンダーは1か月分しか表示されず、空き状況も分かりにくく、ロッカーの性別の選択は電話でしかできませんでした。初めての人が安心して進める流れではありませんでした。",
            },
          },
          {
            heading: { en: "Lead change: show availability before the user commits" },
            items: [
              { title: { en: "Before" }, body: { en: "The calendar showed a single month. Booking was only allowed up to three months ahead, but that limit was never communicated. Users could not plan ahead and had no idea why later dates were unavailable.", ja: "カレンダーは1か月分だけの表示でした。予約できるのは3か月先までですが、その制限はどこにも書かれていませんでした。ユーザーは先の予定を立てられず、先の日付が選べない理由も分かりませんでした。" } },
              { title: { en: "After" }, body: { en: "Two months sit side by side with availability marked by color on each date. Arrival time is chosen by Morning, Afternoon, or Evening, and each slot shows how many spots are left, like \"2 left\" or \"1 left.\" The one thing users most want to know, whether a time is open, is now visible before they commit. A direct answer to Nielsen's visibility of system status.", ja: "2か月分を横に並べ、日付ごとの空き状況を色で示しました。到着時間は Morning、Afternoon、Evening から選び、それぞれの枠に「2 left」「1 left」のように残りの数を表示します。ユーザーがいちばん知りたい、その時間が空いているかどうかが、決める前に分かるようになりました。ニールセンの「システムの状態を見えるようにする」原則に、そのまま応える変更です。" } },
            ],
          },
        ] },
        { groups: [{
          eyebrow: { en: "Goal" },
          heading: { en: "Other improvements" },
          items: [
            { title: { en: "Gender neutral option" }, body: { en: "Locker selection now offers Female, Male, and Gender-Neutral, replacing the phone only process, to support non-binary and gender diverse users.\nWhether each site can physically offer a gender neutral space is an operational question, so this is a proposal to validate with the locations and internal teams, not a change I can confirm alone.", ja: "ロッカーの選択に Female、Male、Gender-Neutral を用意し、電話でしかできなかった手続きに代えました。ノンバイナリーの人や、さまざまな性のあり方の人も使えるようにするためです。\n各施設が実際にジェンダーニュートラルな場所を用意できるかは運営の問題なので、これは私ひとりで決められる変更ではなく、施設や社内のチームと確かめるための提案です。" } },
            { title: { en: "Explicit tax" }, body: { en: "The total now breaks out the tax as its own line. A checkout that had no tax label, and felt opaque, is now transparent.", ja: "合計の中で、税金を別の行に分けて表示するようにしました。税金の表示がなく分かりにくかった支払い画面が、はっきり分かるものになりました。" } },
            { title: { en: "Steps as tabs, clear location indication" }, body: { en: "1. Your Details, 2. Personalize, 3. Payment stay visible throughout, so users always know where they are and what remains. A back control was added. Location is always visible in the top navi bar.", ja: "1. Your Details、2. Personalize、3. Payment を常に表示し、今どこにいて、あと何が残っているかがいつでも分かるようにしました。戻るボタンも加えました。施設の名前は上のナビゲーションバーにいつも表示されます。" } },
            { title: { en: "Clear error states" }, body: { en: "Missing fields are flagged with a red outline and a message, so nothing gets overlooked.", ja: "入力が抜けている項目は赤い枠とメッセージで知らせ、見落としがないようにしました。" } },
          ],
        }] },
      ],
    },
    {
      type: "panel",
      rows: ["s35kVwTGSoWuBKO9tNP4GvQpH4.webp"],
      columns: [
        { groups: [
          {
            eyebrow: { en: "Reflection" },
            heading: { en: "What a heuristic review can and cannot tell you" },
            body: {
              en: "A heuristic review found real problems fast, but it cannot replace testing with actual users. The first time visitor lens caught friction that regular users overlook, though the location comparison and locker solutions still need testing to confirm they work.",
              ja: "ヒューリスティック評価で実際の問題をすばやく見つけられましたが、実際のユーザーによるテストの代わりにはなりません。初めて訪れる人の目線は、いつも使う人が見過ごすつまずきをとらえましたが、施設の比較とロッカーの解決策がうまく働くかは、これからテストで確かめる必要があります。",
            },
          },
          {
            heading: { en: "Next Steps" },
            items: [
              { title: { en: "Test" }, body: { en: "Run moderated sessions on the new booking flow.", ja: "新しい予約の流れで、進行役のつくユーザーテストを行う。" } },
              { title: { en: "Refine" }, body: { en: "Push the location comparison experience further, beyond the Global Overview page.", ja: "Global Overview ページだけでなく、施設を比べる体験をさらに深める。" } },
            ],
          },
        ] },
        { groups: [], button: { label: { en: "View Interactive Mockup" }, url: "https://www.figma.com/proto/O0kw6cyl4mGXOnfbHwjSxc/Thermea-Spa-Village?page-id=0%3A1&node-id=104-867&p=f&viewport=-581%2C21%2C0.5&t=SqEVYg0IDOKquCFs-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=104%3A867" } },
      ],
    },
  ],

  previous: "rituale",
  next: "onigiri",
};
