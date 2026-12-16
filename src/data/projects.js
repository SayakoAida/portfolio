// 作品一覧（Framer の CMS「Projects」と同じ内容）
// ・ready: true の作品は、このサイト内のケーススタディページにリンクします
// ・ready: false の作品は、移行が終わるまで今の Framer サイトのページにリンクします
// ・featured: トップページの「クライアントワーク」に出すかどうか
// ・ux: トップページの「UXコンセプトワーク」に出すかどうか
// ・order: 数字が大きいほど前に並びます

export const projects = [
  { slug: "marina-rave", path: "/works/fanink-marina-rave", title: { en: "Marina rave [Fan Ink]", ja: "Marina rave [Fan Ink]" }, date: "2023", hero: "nkIJMNhd9dRgNLR3TAzbnycOKM.webp", thumb: "XYhnaDR5tERO8N5S1mgLXIL4s.webp", cats: ["print-design", "art-direction", "photoshoot", "branding"], desc: { en: "Art direction and production for a rave culuture inspired campaign shoot.", ja: "レイブカルチャーに着想を得たキャンペーン撮影のアートディレクションと制作。" }, featured: true, ux: false, order: 4, ready: true },
  { slug: "nobis", path: "/works/nobis", title: { en: "Nobis", ja: "Nobis" }, date: "2022 - 2023", hero: "90suSwYxwpdGLka66ech0cwaEdI.webp", thumb: "RZgpRhokCCJ78F20r0xMMdvlEC0.webp", cats: ["print-design", "branding"], desc: { en: "Creative design across brand collateral for a Canadian outerwear brand.", ja: "カナダのアウターブランドのための、ブランドツール全般のクリエイティブデザイン。" }, featured: true, ux: false, order: 3, ready: true },
  { slug: "onigiri", path: "/works/onigiri-co", title: { en: "Onigiri Co.", ja: "Onigiri Co." }, date: "2025 - 2026", hero: "Iqsxg3iYCHXZ9Dsw9rUhXcsXJo.webp", thumb: "wdtx2yLRjpjql7Quk6wPWRxjnXM.webp", cats: ["branding"], desc: { en: "Brand identity and marketing collateral for an onigiri shop repositioning it as a modern meal.", ja: "おにぎりを現代の食事として位置づけ直す、おにぎり店のブランドアイデンティティと販促ツール。" }, featured: true, ux: false, order: 2, ready: true },
  { slug: "vvm", path: "/works/vvm", title: { en: "The Worst Person in the World", ja: "The Worst Person in the World" }, date: "2021", hero: "6bJA0vLRzjf4KeVM3SeZW0WsPxo.webp", thumb: "VBI1kF2njZz6hsIOQIKNnZU7jY.webp", cats: ["typography-title-card"], desc: { en: "Typeface design and title card design for Joachim Trier's Oscar nominated film.", ja: "ヨアキム・トリアー監督のアカデミー賞ノミネート作品のための、書体とタイトルカードのデザイン。" }, featured: true, ux: false, order: 1, ready: true },
  { slug: "fashion-connect", path: "/works/fashion-connect", title: { en: "Fashion Connect", ja: "Fashion Connect" }, date: "2019", hero: "lUgpdI5xFFuMzFuZWLY6Yx4RZeQ.webp", thumb: "CI3FK7ErZGyRLzlPvBByyFxZ9Q.webp", cats: ["print-design"], desc: { en: "A poster design and concept development for a seasonal fashion event at Roppongi Hills.", ja: "六本木ヒルズで開かれる季節のファッションイベントのための、ポスターデザインとコンセプト開発。" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "thermea", path: "/works/thermea-spa", title: { en: "Thermea Spa Village", ja: "Thermea Spa Village" }, date: "2025 - 2026 (7 Weeks)", hero: "Ir6Ka0n4zXbnV8TcA3gKylI6ggg.webp", crop: 1.012, thumb: "vJaAgiA4i5zNNdOiBkYcD2yUcjQ.webp", cats: ["ux-casestudy"], desc: { en: "A review of a Nordic spa's website that finds friction in the booking flow and proposes fixes.", ja: "北欧式スパのウェブサイトを見直し、予約の流れのつまずきを見つけて改善案を出したケーススタディ。" }, featured: true, ux: true, order: 2, ready: true },  // crop：画像のふちに水色の線が入っているので、少しだけ拡大して線を枠の外へ隠す
  { slug: "the-row", path: "/works/the-row", title: { en: "The Row", ja: "The Row" }, date: "2026", hero: "/images/the-row/hero-1600.webp", card: "/images/the-row/thumb.webp", thumb: "/images/the-row/thumb.webp", cats: ["ux-casestudy"], desc: { en: "A redesign of The Row’s women’s outerwear listing page that makes your location and active filters clear, across desktop, tablet and phone.", ja: "The Rowの女性向けアウター一覧ページを、現在の位置と適用中のフィルターが分かるように、デスクトップ、タブレット、スマートフォン向けに再設計しました。" }, featured: false, ux: true, order: 0, ready: true },
  { slug: "rituale", path: "/works/rituale-concept", title: { en: "Rituale", ja: "Rituale" }, date: "2026 (3 Weeks)", hero: "IuzpYpKwX8Uh6Zdz4KRh7GS3mqk.webp", thumb: "tFOhwUUDuPRdSmZ1iOx553Jkgg.webp", cats: ["ux-casestudy"], desc: { en: "Building a visual foundation for a concept habit builder app.", ja: "習慣づくりのコンセプトアプリのための、ビジュアルの土台づくり。" }, featured: true, ux: true, order: 1, ready: true },
  { slug: "hackergal", path: "/works/hackergal", title: { en: "Hackergal", ja: "Hackergal" }, date: "2019 - 2026", hero: "u7nFYFdemTSWSvxhM9M4QYCnU.webp", thumb: "GpS5Kzju5MySoCi02riaBvWyfXw.webp", cats: ["print-design"], desc: { en: "Graphic design across reporting, social, and educational materials for a nonprofit organization.", ja: "非営利団体の活動を伝える、報告書、SNS、教材など幅広いグラフィックデザイン。" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "vogue-fno-2016", path: "/works/vogue-fno-2016", title: { en: "Vogue FNO 2016", ja: "Vogue FNO 2016" }, date: "2016", hero: "rME1CwuRub4QJFoxWFbZmFQ8S2Q.webp", thumb: "SezNBXjDTCeWXwBaIaJ6SaGofJE.webp", cats: ["photoshoot", "print-design"], desc: { en: "A three-part poster series inspired by the backstage crew and mimics the rhythm of a fashion show.", ja: "舞台裏のスタッフに着想を得て、ファッションショーのリズムを表現した3部作のポスター。" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "vogue-fno-2015", path: "/works/vogue-fno-2015", title: { en: "Vogue FNO 2015", ja: "Vogue FNO 2015" }, date: "2015", hero: "Vq6si4gIaxrncxEVcV5Jlt1SNw.webp", thumb: "FxiXyBxR8fcfDl7rSEHTcwy4.webp", cats: ["photoshoot", "print-design"], desc: { en: "An event poster and marketing collateral design for Laforet Harajuku.", ja: "ラフォーレ原宿のイベントポスターと販促ツールのデザイン。" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "future-nostalgia", path: "/works/fanink-future-nostalgia", title: { en: "Future Nostalgia [Fan Ink]", ja: "Future Nostalgia [Fan Ink]" }, date: "2023", hero: "AjjXrAEaqt3Pawvcf1Ra06uclro.webp", thumb: "bchvqkXb6iq7TSb56BhyYMv3VQ.webp", cats: ["print-design", "art-direction", "photoshoot", "branding"], desc: { en: "A B2B sales catalog for the \"Future Nostalgia\" collection.", ja: "「Future Nostalgia」コレクションのための、取引先向けセールスカタログ。" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "facewear", path: "/works/fanink-facewear", title: { en: "Facewear [Fan Ink]", ja: "Facewear [Fan Ink]" }, date: "2023", hero: "iYVomYoea469r3Wc2ntJcKnN6IE.webp", thumb: "UkXuD8AfNeLtqWlpNoiwxFkPE.webp", cats: ["print-design", "photoshoot", "art-direction", "branding"], desc: { en: "A B2B sales catalogue and visual direction for a new accessory line from Fan Ink.", ja: "Fan Ink の新しいアクセサリーラインのための、取引先向けセールスカタログとビジュアルの方向づけ。" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "psg-capsule", path: "/works/fanink-psg-capsule", title: { en: "PSG & Capsule [Fan Ink]", ja: "PSG & Capsule [Fan Ink]" }, date: "2023", hero: "n7dc8ddmRjOY11tJQ0WmHuIhk.webp", thumb: "SgNaVVVl6UzspTxIc14Hue4Nh0.webp", cats: ["print-design", "art-direction", "photoshoot", "branding"], desc: { en: "Art direction and styling for a lifestyle driven campaign.", ja: "ライフスタイルを軸にしたキャンペーンのアートディレクションとスタイリング。" }, featured: false, ux: false, order: 0, ready: true },
  { slug: "auth0", path: "/works/auth0-illustration", title: { en: "Auth0", ja: "Auth0" }, date: "2021", hero: "OTqYU7r8d2PQ2LNlQbbEwYvzFgE.webp", thumb: "svuUnvXZZAl9dUWIQrxMnDr3M.webp", cats: ["branding"], desc: { en: "Illustrations for Auth0's Design Blog, translating technical content into approachable visuals.", ja: "Auth0 のデザインブログのためのイラスト。技術的な内容を親しみやすいビジュアルにしたもの。" }, featured: false, ux: false, order: 0, ready: true },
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

// Works ページの並び順（Framer と同じく、年の文字の新しい順。同じ年は Framer の CMS の並び順）
const cmsOrder = ["auth0", "hackergal", "vvm", "fashion-connect", "vogue-fno-2016", "vogue-fno-2015", "future-nostalgia", "facewear", "marina-rave", "psg-capsule", "nobis", "onigiri", "thermea", "rituale", "the-row"];
export const worksIndex = [...projects].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : cmsOrder.indexOf(a.slug) - cmsOrder.indexOf(b.slug)));

const byOrder = (a, b) => b.order - a.order;
export const featuredProjects = projects.filter((p) => p.featured && !p.ux).sort(byOrder).slice(0, 4);
export const uxProjects = projects.filter((p) => p.ux).sort(byOrder).slice(0, 3);
export const getProject = (slug) => projects.find((p) => p.slug === slug);

import { localizePath } from "../i18n/ui.js";

// 作品ページへのリンク先を返す
export function projectHref(project, lang) {
  if (!project.ready) return `https://sayakoaida.com${project.path}`;
  return localizePath(project.path, lang);
}
