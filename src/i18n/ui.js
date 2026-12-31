// サイト全体で使う短い文言（ナビ、ボタン、見出しなど）
// 英語と日本語を同じキーで並べています。文言を変えたいときはここを編集します。

import { editions } from "../data/editions.js";

export const languages = { en: "EN", ja: "JA" };

export const ui = {
  en: {
    "nav.works": "Works",
    "nav.about": "About",
    "nav.personal": "Personal Site",
    "nav.contact": "Get in touch",

    "hero.label": "Featured Project",
    "hero.view": "View Project",

    "home.intro.lead": "Graphic Designer with 6+ years of experience.",
    "home.intro.rest":
      "I care about building cohesive brand experiences where identity and behaviour align to create meaningful connections.",
    "home.featured": "Featured Client Works",
    "home.ux": "Digital Works",
    "home.services": "What I Can Do",
    "home.testimonials": "Testimonials",
    "home.quote": "From Tokyo to Toronto, curiosity moved me, and it still does",
    "home.story": [
      "While working at a design studio in Tokyo, I grew curious about creative scenes overseas, especially where fashion, music, art and graphic design meet, and the bold art direction that comes out of them. So I spent a year saving up and moved abroad.",
      "After a short study program in London, I settled in Toronto. Working alongside people from so many backgrounds changed how I think about culture, and about who design is really for.",
      "I've always loved bringing a brand's story to life through visuals. In Toronto, I also grew drawn to a different kind of design: the kind that makes things easier for the people who use them.",
      "Living abroad has also given me a fresh view of Japanese culture and design.",
      "For me, good design starts with understanding people and the situations they're in. I stay curious, look closely, and keep an open mind.",
    ],

    "common.backToTop": "Back to Top",
    "common.otherProject": "Other Project",

    "cta.title": "Let's talk about what you need.",
    "cta.button": "Get in touch",

    "footer.email": "Email",
    "footer.phone": "Phone",
    "footer.made": "@Toronto/Made in Japan",

    "case.contribution": "Role",
    "case.team": "Team",
    "case.tools": "Tools",

    "works.index": "Index:",
    "works.all": "ALL",

    "about.body": [
      "I'm a graphic designer with a curiosity for how things are made, whether it's a brand or a story. Over the past six years, I've worked across studios and in-house teams in Tokyo and Canada, as well as a few years of freelance experience, helping brands uncover what makes them unique and bringing that to life through design.",
      "My work spans brand identity, campaign, art direction, and includes title design for the film The Worst Person in the World (2021). I am currently studying Information Management with a focus on UX design, research, and business.",
      "Outside of work, I enjoy drawing with coloured pencils, exploring the city and watching movies and stop motion animation.",
    ],
    "about.clientsLabel": "[Selected Clients]",
    "about.clients": "Nobis, Fan Ink, Auth0, Hackergal, TMEIC, Daiwa House, Oslo Pictures, RMK, Peach Aviation, Laforet Harajuku",
    "about.quote": "From identity to campaign, and everything in between",
    "about.cta": "Let's talk about what in your mind.",

    "contact.title": "Contact",
    "contact.lead": "For inquiries, collaborations, or project discussions, please fill out the form.  I will respond as soon as possible to explore the next steps.",
    "contact.name": "Name",
    "contact.company": "Company Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.placeholder": "......",
    "contact.messagePlaceholder": "What's in your mind",
    "contact.submit": "Submit",
    "contact.sending": "Sending",
    "contact.thanks": "Thank you",
    "contact.error": "Something went wrong",
  },

  // 日本語版は英語版の複製です。日本語にするのは本文の文章だけで、
  // ここに書いていないもの（見出し、ナビ、ボタンなど）は自動で英語版と同じになります。
  ja: {
    "about.body": [
      "ブランドや物語など、さまざまなものがどのように形づくられていくのかに関心を持ってきました。これまで6年間、東京とカナダのデザインスタジオやインハウスチームで経験を積み、フリーランスとしても活動してきました。ブランドならではの個性や魅力を見つけ、それをデザインを通じて表現することを大切にしています。",
      "ブランドアイデンティティやキャンペーン、アートディレクションを中心に手がけ、映画『The Worst Person in the World』（2021年）ではタイトルデザインを担当しました。現在は、UXデザイン、リサーチ、ビジネスについて学んでいます。",
      "仕事以外では、色鉛筆で絵を描くことや、街を歩くこと、映画やストップモーションアニメを観ることが好きです。",
    ],
    "contact.lead": "お仕事のご依頼、コラボレーション、プロジェクトのご相談は、こちらのフォームからご連絡ください。内容を確認して、できるだけ早くお返事いたします。",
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
// 日本語の文中にある英語（The Row、Women’s Outerwear など）が途中で改行されないよう、
// 英字どうしの間の半角スペースを改行しないスペースに置き換えます
const keepLatin = (v) =>
  typeof v === "string" ? v.replace(/(?<=[A-Za-z0-9’'&$.,()]) (?=[A-Za-z0-9&$(])/g, "\u00a0")
  : Array.isArray(v) ? v.map(keepLatin) : v;

export function tr(value, lang) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const v = value[lang] ?? value.en;
    return lang === "ja" ? keepLatin(v) : v;
  }
  return value;
}

// edition（"ux" か "graphic"）を渡すと、その版の文章（src/data/editions.js の text）を優先する
export function useTranslations(lang, edition = "") {
  const own = editions[edition]?.text ?? {};
  return (key) => own[lang]?.[key] ?? ui[lang]?.[key] ?? own.en?.[key] ?? ui.en[key];
}

// サイトの置き場所（astro.config.mjs の base）を先頭に付ける
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export function withBase(path) {
  return BASE + path;
}

// 言語ごとのURLを作る。path は言語に関係ない共通のパス（例: "/works/fashion-connect"）
// edition を渡すと、その版の中のURLになる（例: "/ux/works/the-row"、"/ux/ja/works"）
export function localizePath(path, lang, edition = "") {
  const prefix = edition ? `/${edition}` : "";
  if (lang === "ja") return withBase(prefix + (path === "/" ? "/ja/" : `/ja${path}`));
  return withBase(prefix + path);
}

// このサイトにすでにあるページ。ここにないページ（Works、About、Contact など）は、
// 移行が終わるまで今の Framer サイトにリンクします。ページを作ったらここに足してください。
const builtPages = [
  "/", "/works", "/about", "/contact",
  "/works/fashion-connect", "/works/the-row", "/works/hitotabi",
  "/works/fanink-marina-rave", "/works/nobis", "/works/onigiri-co", "/works/vvm", "/works/thermea-spa", "/works/rituale-concept",
  "/works/hackergal", "/works/vogue-fno-2016", "/works/vogue-fno-2015", "/works/fanink-future-nostalgia", "/works/fanink-facewear", "/works/fanink-psg-capsule", "/works/auth0-illustration",
];
export function pageHref(path, lang, edition = "") {
  return builtPages.includes(path) ? localizePath(path, lang, edition) : `https://sayakoaida.com${path}`;
}

// Framer に置いてある画像を読み込むためのURL
// 本番前に画像を public/images に保存したら、ここを書き換えるだけで全ページが切り替わります。
export function img(id, width = 2000) {
  // 「/」で始まるものは、このサイトの public/ に置いた画像
  if (id.startsWith("/")) return withBase(id);
  return `https://framerusercontent.com/images/${id}?scale-down-to=${width}`;
}

