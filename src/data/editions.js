// 応募先ごとの版（UX用とグラフィック用）
// ・/ux/ と /graphic/ で、それぞれの版が開きます（日本語は /ux/ja/ と /graphic/ja/）
// ・ここに書いていないもの（作品ページ、クライアントの声、ナビなど）は、元のサイトと共通です
// ・文章を変えたいときは text、作品の順番や数を変えたいときは featured、digital、works を編集します
//   （作品は projects.js の slug で書きます。works に書かなかった作品は、一覧の最後に並びます）

export const editions = {
  ux: {
    pageTitle: "Sayako Aida | UX Designer",
    worksDescription: "Selected UX and design works by Sayako Aida.",
    ogImage: "/og-image-ux.jpg",
    ogAlt: "Sayako Aida, UX Designer",
    // トップの大きな画像
    hero: { slug: "hitotabi", front: "/images/hitotabi/home-front.webp", back: "/images/hitotabi/home-back.webp", frontMobile: "/images/hitotabi/home-mobile.webp", labelsBottom: true },
    digitalFirst: true, // UX の作品をクライアントワークより先に出す
    digital: ["hitotabi", "thermea", "rituale", "the-row"],
    featured: ["marina-rave", "nobis"],
    works: ["hitotabi", "thermea", "rituale", "the-row", "onigiri", "nobis", "marina-rave", "hackergal", "auth0"],
    categoryFirst: "ux-casestudy",
    services: ["UX Design", "Accessibility", "Design Systems", "Prototyping", "Branding"],
    servicesCaption: "Clear, accessible, considered.",
    servicesSummary: {
      en: "Heuristic evaluation, site maps and user flows\nInterfaces, components and prototypes\nand the brand thinking that ties them together",
      ja: "ヒューリスティック評価・サイトマップ・ユーザーフロー\nUI・コンポーネント・プロトタイプ\nそれらをつなぐブランドの視点",
    },
    text: {
      en: {
        "home.intro.lead": "UX Designer with 6+ years in graphic and brand design.",
        "home.intro.rest": "I design digital experiences that are clear, accessible and beautiful, so people always know where they are and what to do next.",
        "home.ux": "UX Case Studies",
        "about.body": [
          "I'm a UX designer with a background in graphic and brand design. Over the past six years, I've worked across studios and in-house teams in Tokyo and Canada, as well as a few years of freelance experience, and learned how much a small visual decision can change the way people understand something.",
          "That led me to UX. My case studies cover a booking flow, an accessible product listing page and a design system for a habit app. I hold AODA and W3Cx accessibility certifications, and I am currently studying Information Management with a focus on UX design, research, and business.",
          "Outside of work, I enjoy drawing with coloured pencils, exploring the city and watching movies and stop motion animation.",
        ],
        "about.quote": "From brand to interface, and everything in between",
      },
      ja: {
        "about.body": [
          "グラフィックとブランドデザインの経験をもとに、UXデザインに取り組んでいます。これまで6年間、東京とカナダのデザインスタジオやインハウスチーム、フリーランスで経験を積むなかで、小さな見た目の判断ひとつで、人の理解のしやすさが大きく変わることを学びました。",
          "その気づきが、UXに関心を持つきっかけになりました。ケーススタディでは、予約フローの改善、アクセシビリティに配慮した商品一覧ページ、習慣づくりアプリのデザインシステムに取り組んでいます。AODAとW3Cxのアクセシビリティ認定を取得し、現在は大学で情報マネジメントを専攻しながら、UXデザイン、リサーチ、ビジネスについて学んでいます。",
          "仕事以外では、色鉛筆で絵を描くことや、街を歩くこと、映画やストップモーションアニメを観ることが好きです。",
        ],
      },
    },
  },

  graphic: {
    pageTitle: "Sayako Aida | Graphic & Brand Designer",
    worksDescription: "Selected works by Sayako Aida, graphic and brand designer.",
    // トップの大きな画像は、グラフィックの作品のまま
    hero: { slug: "fashion-connect", front: "BSPCHMs7d6kTvTcn0jqgyoKPy4.webp", back: "uzYy9yflRZCBAXxmRJYM7heHPY.webp", frontMobile: "CTYu5eHgO9jDv8WbGcYesBnxsT0.webp" },
    featured: ["marina-rave", "nobis", "onigiri", "vvm", "future-nostalgia", "vogue-fno-2016"],
    digital: ["thermea", "rituale"],
    works: ["marina-rave", "nobis", "onigiri", "vvm", "future-nostalgia", "facewear", "psg-capsule", "vogue-fno-2016", "vogue-fno-2015", "fashion-connect", "hackergal", "auth0", "hitotabi", "thermea", "rituale", "the-row"],
    text: {
      en: {
        "home.intro.lead": "Graphic & Brand Designer with 6+ years of experience.",
        "about.body": [
          "I'm a graphic and brand designer with a curiosity for how things are made, whether it's a brand or a story. Over the past six years, I've worked across studios and in-house teams in Tokyo and Canada, as well as a few years of freelance experience, helping brands uncover what makes them unique and bringing that to life through design.",
          "My work spans brand identity, campaign, art direction, print and photo retouching, and includes title design for the film The Worst Person in the World (2021).",
          "Outside of work, I enjoy drawing with coloured pencils, exploring the city and watching movies and stop motion animation.",
        ],
      },
      ja: {
        "about.body": [
          "ブランドや物語など、さまざまなものがどのように形づくられていくのかに関心を持ってきました。これまで6年間、東京とカナダのデザインスタジオやインハウスチームで経験を積み、フリーランスとしても活動してきました。ブランドならではの個性や魅力を見つけ、それをデザインを通じて表現することを大切にしています。",
          "ブランドアイデンティティやキャンペーン、アートディレクション、印刷物、フォトレタッチを中心に手がけ、映画『The Worst Person in the World』（2021年）ではタイトルデザインを担当しました。",
          "仕事以外では、色鉛筆で絵を描くことや、街を歩くこと、映画やストップモーションアニメを観ることが好きです。",
        ],
      },
    },
  },
};

// 今開いているページの URL から、どの版かを調べる（元のサイトなら空文字）
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export function editionOf(url) {
  const first = url.pathname.slice(BASE.length).split("/").filter(Boolean)[0];
  return first in editions ? first : "";
}
