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

    "home.intro.lead": "Graphic Designer with [[6+ years]] of experience.",
    "home.intro.rest":
      "I care about building cohesive brand experiences where identity and behaviour align to create meaningful connections.",
    "home.featured": "Featured Client Works",
    "home.ux": "Concept UX Works",
    "home.testimonials": "Testimonials",
    "home.quote": "From Tokyo to Toronto, curiosity moved me, and it still does",
    "home.story": [
      "While working at a design studio in Tokyo, I became interested in creative scenes overseas, particularly the intersection of fashion, music, art, and graphic design, as well as bold art direction. Wanting to broaden my perspective, I spent a year saving money before moving abroad.",
      "After a short study program in London, I moved to Toronto. Working with people from diverse backgrounds deepened my understanding of different cultures and broadened my perspective on design.",
      "I had always been drawn to bringing a brand's identity and story to life through visual design. In Toronto, my interests expanded to include design that solves problems, streamlines processes, and improves how organizations and services operate.",
      "Living abroad gave me a new perspective on Japanese culture and design.",
      "Today, I believe meaningful design begins with understanding people and their circumstances. Through empathy, observation, and openness to different perspectives, I aim to create thoughtful and meaningful design.",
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

  // 日本語版は英語版の複製です。日本語にするのは本文の文章だけで、
  // ここに書いていないもの（見出し、ナビ、ボタンなど）は自動で英語版と同じになります。
  ja: {
    "home.story": [
      "東京のデザインスタジオで数年間働くなかで、海外のクリエイティブシーンに関心を持つようになりました。特に当初は、ファッションや音楽、アートとグラフィックデザインが交差する表現や、大胆なアートディレクションに惹かれていました。そうした表現に触れ、自分の視野を広げたいと思い、1年間資金を貯めて海外へ出ることを決めました。",
      "短期留学でロンドンを訪れた後、トロントへ移住しました。多様なバックグラウンドを持つ人たちと出会い、一緒に働く中で、人や文化への理解が深まり、デザインへの関心も広がっていきました。",
      "それまでは、ブランドの世界観やメッセージを視覚的に表現し、人に届けることに強く関心がありました。トロントでは、そうした表現に加え、人の課題を解決したり、情報や業務の流れを整理したり、組織やサービスの仕組みをよりよくするデザインにもより興味を持つようになりました。人や情報、組織の関係性を捉え、仕組みそのものを考えることにも魅力を感じています。",
      "また、海外で暮らしたことで、日本の文化やデザインを外から見つめ直す機会にもなりました。",
      "こうした経験から、デザインに取り組む際には、表現のあり方だけでなく、その背景にある人や状況を理解することも大切にしています。共感と観察を通じて相手の立場を考え、異なる視点を取り入れることが、より意味のあるデザインにつながると考えています。",
    ],
  },
};

// { en: "...", ja: "..." } の形の値から、その言語の文を取り出す。ja がなければ英語を使う
export function tr(value, lang) {
  if (value && typeof value === "object" && !Array.isArray(value)) return value[lang] ?? value.en;
  return value;
}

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

// [[ ]] の印を外した文字（ページの説明文など、動かさない場所で使う）
export const plain = (s) => String(s).replace(/\[\[(.+?)\]\]/g, "$1");
