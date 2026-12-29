// 作品一覧（Framer の CMS「Projects」と同じ内容）
// ・ready: true の作品は、このサイト内のケーススタディページにリンクします
// ・ready: false の作品は、移行が終わるまで今の Framer サイトのページにリンクします
// ・featured: トップページの「クライアントワーク」に出すかどうか
// ・ux: トップページの「UXコンセプトワーク」に出すかどうか
// ・order: 数字が大きいほど前に並びます

export const projects = [
  { slug: "hitotabi", path: "/works/hitotabi", title: { en: "Hitotabi", ja: "Hitotabi" }, date: "2026", hero: "/images/hitotabi/home-front.webp", card: "/images/hitotabi/card-honolulu-v3.webp", thumb: "/images/hitotabi/card-honolulu-tall-v3.webp", uxTag: "Group Flight Booking", cats: ["ux-casestudy", "branding"], desc: { en: "A group booking app that brings flights from different cities into one trip", ja: "出発地のちがう便をひとつの旅行にまとめる、グループ予約アプリ" }, featured: false, ux: true, order: 3, ready: true },
  { slug: "marina-rave", path: "/works/fanink-marina-rave", title: { en: "Marina rave [Fan Ink]", ja: "Marina rave [Fan Ink]" }, date: "2023", hero: "nkIJMNhd9dRgNLR3TAzbnycOKM.webp", thumb: "XYhnaDR5tERO8N5S1mgLXIL4s.webp", cats: ["print-design", "art-direction", "photoshoot", "branding"], desc: { en: "Campaign Art Direction", ja: "キャンペーン撮影のアートディレクション" }, featured: true, ux: false, order: 4, ready: true },
  { slug: "nobis", path: "/works/nobis", title: { en: "Nobis", ja: "Nobis" }, date: "2022 - 2023", hero: "90suSwYxwpdGLka66ech0cwaEdI.webp", thumb: "RZgpRhokCCJ78F20r0xMMdvlEC0.webp", cats: ["print-design", "branding"], desc: { en: "Graphic Design for an Outerwear Brand", ja: "アウターブランドのグラフィックデザイン" }, featured: true, ux: false, order: 3, ready: true },
  { slug: "onigiri", path: "/works/onigiri-co", title: { en: "Onigiri Co.", ja: "Onigiri Co." }, date: "2025 - 2026", hero: "Iqsxg3iYCHXZ9Dsw9rUhXcsXJo.webp", thumb: "wdtx2yLRjpjql7Quk6wPWRxjnXM.webp", cats: ["branding"], desc: { en: "Brand Identity and Marketing Collateral for an Onigiri Shop", ja: "おにぎり店のブランドアイデンティティと販促ツール" }, featured: true, ux: false, order: 2, ready: true },
  { slug: "vvm", path: "/works/vvm", title: { en: "The Worst Person in the World", ja: "The Worst Person in the World" }, date: "2021", hero: "6bJA0vLRzjf4KeVM3SeZW0WsPxo.webp", thumb: "VBI1kF2njZz6hsIOQIKNnZU7jY.webp", cats: ["typography-title-card"], desc: { en: "Film Title Cards and Custom Typeface", ja: "映画のタイトルカードとオリジナル書体" }, featured: true, ux: false, order: 1, ready: true },
  { slug: "fashion-connect", path: "/works/fashion-connect", title: { en: "Fashion Connect", ja: "Fashion Connect" }, date: "2019", hero: "lUgpdI5xFFuMzFuZWLY6Yx4RZeQ.webp", thumb: "CI3FK7ErZGyRLzlPvBByyFxZ9Q.webp", cats: ["print-design"], desc: { en: "Fashion Event Concept and Poster", ja: "ファッションイベントのコンセプトとポスター" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "thermea", path: "/works/thermea-spa", title: { en: "Thermea Spa Village", ja: "Thermea Spa Village" }, date: "2025 - 2026 (7 Weeks)", hero: "Ir6Ka0n4zXbnV8TcA3gKylI6ggg.webp", crop: 1.012, thumb: "3NywHeWDkbhrF9wHhz6CEGHVIA.webp", thumbAt: "0 50%", uxTag: "Booking Flow Redesign", cats: ["ux-casestudy"], desc: { en: "Improving the Booking Flow for a Nordic Spa", ja: "北欧式スパの予約フロー改善" }, featured: true, ux: true, order: 2, ready: true },  // thumbAt：縦長のカードで、画像のどこを見せるか（ノートパソコンの左端が切れないように左に寄せる）。crop：画像のふちに水色の線が入っているので、少しだけ拡大して線を枠の外へ隠す
  { slug: "the-row", path: "/works/the-row", title: { en: "The Row", ja: "The Row" }, date: "2026", hero: "/images/the-row/hero-1600.webp", card: "/images/the-row/thumb.webp", thumb: "/images/the-row/thumb.webp", uxTag: "Accessibility Redesign", cats: ["ux-casestudy"], desc: { en: "A redesign of The Row’s women’s outerwear listing page that makes your location and active filters clear, across desktop, tablet and phone", ja: "商品一覧ページのリデザイン" }, featured: false, ux: true, order: 0, ready: true },
  { slug: "rituale", path: "/works/rituale-concept", title: { en: "Rituale", ja: "Rituale" }, date: "2026 (3 Weeks)", hero: "/images/rituale/hero.webp", thumb: "/images/rituale/card.webp", uxTag: "App Concept / Design System", cats: ["ux-casestudy"], desc: { en: "Building a visual foundation for a concept habit builder app", ja: "習慣づくりのコンセプトアプリを支える、デザインシステム" }, featured: true, ux: true, order: 1, ready: true },
  { slug: "hackergal", path: "/works/hackergal", title: { en: "Hackergal", ja: "Hackergal" }, date: "2019 - 2026", hero: "u7nFYFdemTSWSvxhM9M4QYCnU.webp", thumb: "GpS5Kzju5MySoCi02riaBvWyfXw.webp", cats: ["print-design"], desc: { en: "Graphic Design for a Nonprofit", ja: "非営利団体のグラフィックデザイン" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "vogue-fno-2016", path: "/works/vogue-fno-2016", title: { en: "Vogue FNO 2016", ja: "Vogue FNO 2016" }, date: "2016", hero: "rME1CwuRub4QJFoxWFbZmFQ8S2Q.webp", thumb: "SezNBXjDTCeWXwBaIaJ6SaGofJE.webp", cats: ["photoshoot", "print-design"], desc: { en: "Fashion Event Poster and Promotional Materials", ja: "ファッションイベントのコンセプトと販促ツール" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "vogue-fno-2015", path: "/works/vogue-fno-2015", title: { en: "Vogue FNO 2015", ja: "Vogue FNO 2015" }, date: "2015", hero: "Vq6si4gIaxrncxEVcV5Jlt1SNw.webp", thumb: "FxiXyBxR8fcfDl7rSEHTcwy4.webp", cats: ["photoshoot", "print-design"], desc: { en: "Fashion Event Poster and Promotional Materials", ja: "ファッションイベントのコンセプトと販促ツール" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "future-nostalgia", path: "/works/fanink-future-nostalgia", title: { en: "Future Nostalgia [Fan Ink]", ja: "Future Nostalgia [Fan Ink]" }, date: "2023", hero: "AjjXrAEaqt3Pawvcf1Ra06uclro.webp", thumb: "bchvqkXb6iq7TSb56BhyYMv3VQ.webp", cats: ["print-design", "art-direction", "photoshoot", "branding"], desc: { en: "Wholesale Collection Catalogue", ja: "コレクションのセールスカタログ" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "facewear", path: "/works/fanink-facewear", title: { en: "Facewear [Fan Ink]", ja: "Facewear [Fan Ink]" }, date: "2023", hero: "iYVomYoea469r3Wc2ntJcKnN6IE.webp", thumb: "UkXuD8AfNeLtqWlpNoiwxFkPE.webp", cats: ["print-design", "photoshoot", "art-direction", "branding"], desc: { en: "Art Direction and Catalogue for a New Accessories Line", ja: "新アクセサリーラインのアートディレクションとカタログ" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "psg-capsule", path: "/works/fanink-psg-capsule", title: { en: "PSG & Capsule [Fan Ink]", ja: "PSG & Capsule [Fan Ink]" }, date: "2023", hero: "n7dc8ddmRjOY11tJQ0WmHuIhk.webp", thumb: "SgNaVVVl6UzspTxIc14Hue4Nh0.webp", cats: ["print-design", "art-direction", "photoshoot", "branding"], desc: { en: "Lifestyle Campaign Art Direction and Styling", ja: "ライフスタイルキャンペーンのアートディレクションとスタイリング" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "auth0", path: "/works/auth0-illustration", title: { en: "Auth0", ja: "Auth0" }, date: "2021", hero: "OTqYU7r8d2PQ2LNlQbbEwYvzFgE.webp", thumb: "svuUnvXZZAl9dUWIQrxMnDr3M.webp", cats: ["branding"], desc: { en: "Design Blog Illustrations", ja: "デザインブログのイラスト" }, featured: false, ux: false, order: 0, ready: true },
];

// Works ページの分類（Framer の CMS「Category collection」と同じ順番）
export const categories = [
  { slug: "art-direction", title: "ART DIRECTION" },
  { slug: "branding", title: "BRANDING" },
  { slug: "print-design", title: "PRINT & DIGITAL DESIGN" },
  { slug: "photoshoot", title: "PHOTOSHOOT" },
  { slug: "typography-title-card", title: "TYPOGRAPHY & TITLE CARD" },
  { slug: "ux-casestudy", title: "UX CASE STUDY" },
];

// Works ページの並び順（Framer と同じく、年の文字の新しい順。同じ年は Framer の CMS の並び順）。worksTop の作品は、年に関係なく一番前に出す
const worksTop = ["hitotabi"];
const cmsOrder = ["auth0", "hackergal", "vvm", "fashion-connect", "vogue-fno-2016", "vogue-fno-2015", "future-nostalgia", "facewear", "marina-rave", "psg-capsule", "nobis", "onigiri", "hitotabi", "thermea", "rituale", "the-row"];
export const worksIndex = [...projects].sort((a, b) => worksTop.includes(b.slug) - worksTop.includes(a.slug) || (a.date < b.date ? 1 : a.date > b.date ? -1 : cmsOrder.indexOf(a.slug) - cmsOrder.indexOf(b.slug)));

const byOrder = (a, b) => b.order - a.order;
export const featuredProjects = projects.filter((p) => p.featured && !p.ux).sort(byOrder).slice(0, 4);
export const uxProjects = projects.filter((p) => p.ux).sort(byOrder).slice(0, 4);
export const getProject = (slug) => projects.find((p) => p.slug === slug);

// 版（UX用、グラフィック用）ごとの作品の並び。edition が空なら元のサイトの並び
import { editions } from "./editions.js";
const pick = (slugs) => slugs.map((s) => {
  const p = getProject(s);
  if (!p) throw new Error(`editions.js の作品名が projects.js にありません: ${s}`);
  return p;
});
export function editionProjects(edition = "") {
  const e = editions[edition];
  if (!e) return { featured: featuredProjects, digital: uxProjects, works: worksIndex };
  const first = pick(e.works);
  return { featured: pick(e.featured), digital: pick(e.digital), works: [...first, ...worksIndex.filter((p) => !first.includes(p))] };
}

import { localizePath } from "../i18n/ui.js";

// 作品ページへのリンク先を返す
export function projectHref(project, lang, edition = "") {
  if (!project.ready) return `https://sayakoaida.com${project.path}`;
  return localizePath(project.path, lang, edition);
}
