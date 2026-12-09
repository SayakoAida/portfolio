// サイト全体で使う短い文言（ナビ、ボタン、見出しなど）
// 英語と日本語を同じキーで並べています。文言を変えたいときはここを編集します。

export const languages = { en: "EN", ja: "JA" };

export const ui = {
  en: {
    "nav.works": "Works",
    "nav.about": "About",
    "nav.personal": "Personal Website",
    "nav.contact": "Get in touch",

    "hero.label": "Featured Project",
    "hero.view": "View Project",

    "home.intro.lead": "Graphic Designer with 6+ years of experience.",
    "home.intro.rest":
      "I care about building cohesive brand experiences where identity and behaviour align to create meaningful connections.",
    "home.intro.button": "About me",
    "home.featured": "Featured Client Works",
    "home.ux": "Concept UX Works",
    "home.testimonials": "Testimonials",
    "home.quote": "From Tokyo to Toronto, curiosity moved me, and it still does",
    "home.story": [
      "I spent years at a design studio in Tokyo. Over time, I grew curious about seeing Japan from the outside. After a year of freelancing, bartending at night, and saving, I started my relocation journey.",
      "Toronto has since shaped how I think about people, culture, and design. Living in one of the world's most diverse cities broadened my perspective and helped me understand my own values, both personally and professionally.",
      "It also changed how I see Japan. In many ways, I understand it better from here than I ever did from within, and I've come to appreciate it more and more.",
      "For me, meaningful design begins with empathy, observation, and a genuine desire to understand different perspectives.",
    ],

    "common.backToTop": "Back to Top",
    "common.otherProject": "Other Project",

    "cta.title": "Let's talk about what you need.",
    "cta.button": "Get in touch",

    "footer.email": "Email",
    "footer.phone": "Phone",
    "footer.made": "@Toronto/Made in Japan",

    "case.contribution": "Contribution",
    "case.team": "Team",
  },

  ja: {
    "nav.works": "作品",
    "nav.about": "プロフィール",
    "nav.personal": "個人サイト",
    "nav.contact": "お問い合わせ",

    "hero.label": "注目のプロジェクト",
    "hero.view": "プロジェクトを見る",

    "home.intro.lead": "グラフィックデザイナーとして6年以上の経験があります。",
    "home.intro.rest":
      "ブランドの見た目とふるまいがひとつにそろい、人との意味のあるつながりを生むブランド体験をつくることを大切にしています。",
    "home.intro.button": "プロフィール",
    "home.featured": "クライアントワーク",
    "home.ux": "UXコンセプトワーク",
    "home.testimonials": "クライアントの声",
    "home.quote": "東京からトロントへ。好奇心が私を動かし、今も動かし続けています。",
    "home.story": [
      "東京のデザインスタジオで数年間働くうちに、日本を外側から見てみたいと思うようになりました。1年間、フリーランスと夜のバーテンダーで資金を貯め、移住への一歩を踏み出しました。",
      "トロントでの暮らしは、人、文化、デザインについての考え方を大きく変えてくれました。世界でもっとも多様な都市のひとつで暮らすことで視野が広がり、仕事でも私生活でも、自分が大切にしている価値観に気づくことができました。",
      "日本の見え方も変わりました。中にいたころよりも、ここからのほうが日本をよく理解できていると感じることも多く、その良さを改めて実感しています。",
      "私にとって意味のあるデザインは、共感と観察、そして異なる視点を本気で理解しようとする気持ちから始まります。",
    ],

    "common.backToTop": "トップへ戻る",
    "common.otherProject": "ほかの作品",

    "cta.title": "まずはお気軽にご相談ください。",
    "cta.button": "お問い合わせ",

    "footer.email": "メール",
    "footer.phone": "電話",
    "footer.made": "@Toronto/Made in Japan",

    "case.contribution": "担当",
    "case.team": "チーム",
  },
};

export function useTranslations(lang) {
  return (key) => ui[lang]?.[key] ?? ui.en[key];
}

// サイトの置き場所（astro.config.mjs の base）を先頭に付ける
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export function withBase(path) {
  return BASE + path;
}

// 言語ごとのURLを作る。path は言語に関係ない共通のパス（例: "/works/fashion-connect"）
export function localizePath(path, lang) {
  if (lang === "ja") return withBase(path === "/" ? "/ja/" : `/ja${path}`);
  return withBase(path);
}

// このサイトにすでにあるページ。ここにないページ（Works、About、Contact など）は、
// 移行が終わるまで今の Framer サイトにリンクします。ページを作ったらここに足してください。
const builtPages = ["/", "/works/fashion-connect"];
export function pageHref(path, lang) {
  return builtPages.includes(path) ? localizePath(path, lang) : `https://sayakoaida.com${path}`;
}

// Framer に置いてある画像を読み込むためのURL
// 本番前に画像を public/images に保存したら、ここを書き換えるだけで全ページが切り替わります。
export function img(id, width = 2000) {
  return `https://framerusercontent.com/images/${id}?scale-down-to=${width}`;
}
