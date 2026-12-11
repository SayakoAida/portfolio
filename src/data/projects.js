// 作品一覧（Framer の CMS「Projects」と同じ内容）
// ・ready: true の作品は、このサイト内のケーススタディページにリンクします
// ・ready: false の作品は、移行が終わるまで今の Framer サイトのページにリンクします
// ・featured: トップページの「クライアントワーク」に出すかどうか
// ・ux: トップページの「UXコンセプトワーク」に出すかどうか
// ・order: 数字が大きいほど前に並びます

export const projects = [
  { slug: "marina-rave", path: "/works/fanink-marina-rave", title: { en: "Marina rave [Fan Ink]", ja: "Marina rave [Fan Ink]" }, date: "2023", hero: "nkIJMNhd9dRgNLR3TAzbnycOKM.webp", featured: true, ux: false, order: 4, ready: false },
  { slug: "nobis", path: "/works/nobis", title: { en: "Nobis", ja: "Nobis" }, date: "2022 - 2023", hero: "90suSwYxwpdGLka66ech0cwaEdI.webp", featured: true, ux: false, order: 3, ready: false },
  { slug: "onigiri", path: "/works/onigiri-co", title: { en: "Onigiri Co.", ja: "Onigiri Co." }, date: "2025 - 2026", hero: "Iqsxg3iYCHXZ9Dsw9rUhXcsXJo.webp", featured: true, ux: false, order: 2, ready: false },
  { slug: "vvm", path: "/works/vvm", title: { en: "The Worst Person in the World", ja: "The Worst Person in the World" }, date: "2021", hero: "6bJA0vLRzjf4KeVM3SeZW0WsPxo.webp", featured: true, ux: false, order: 1, ready: false },
  { slug: "fashion-connect", path: "/works/fashion-connect", title: { en: "Fashion Connect", ja: "Fashion Connect" }, date: "2019", hero: "lUgpdI5xFFuMzFuZWLY6Yx4RZeQ.webp", thumb: "CI3FK7ErZGyRLzlPvBByyFxZ9Q.webp", featured: false, ux: false, order: 0, ready: true },
  { slug: "thermea", path: "/works/thermea-spa", title: { en: "Thermea Spa Village", ja: "Thermea Spa Village" }, date: "2025 - 2026 (7 Weeks)", hero: "Ir6Ka0n4zXbnV8TcA3gKylI6ggg.webp", crop: 1.012, featured: true, ux: true, order: 2, ready: false },  // crop：画像のふちに水色の線が入っているので、少しだけ拡大して線を枠の外へ隠す
  { slug: "rituale", path: "/works/rituale-concept", title: { en: "Rituale", ja: "Rituale" }, date: "2026 (3 Weeks)", hero: "IuzpYpKwX8Uh6Zdz4KRh7GS3mqk.webp", featured: true, ux: true, order: 1, ready: false },
  { slug: "hackergal", path: "/works/hackergal", title: { en: "Hackergal", ja: "Hackergal" }, date: "2019 - 2026", hero: "u7nFYFdemTSWSvxhM9M4QYCnU.webp", thumb: "GpS5Kzju5MySoCi02riaBvWyfXw.webp", featured: false, ux: false, order: 0, ready: false },
  { slug: "vogue-fno-2016", path: "/works/vogue-fno-2016", title: { en: "Vogue FNO 2016", ja: "Vogue FNO 2016" }, date: "2016", hero: "rME1CwuRub4QJFoxWFbZmFQ8S2Q.webp", thumb: "SezNBXjDTCeWXwBaIaJ6SaGofJE.webp", featured: false, ux: false, order: 0, ready: false },
];

const byOrder = (a, b) => b.order - a.order;
export const featuredProjects = projects.filter((p) => p.featured && !p.ux).sort(byOrder).slice(0, 4);
export const uxProjects = projects.filter((p) => p.ux).sort(byOrder).slice(0, 2);
export const getProject = (slug) => projects.find((p) => p.slug === slug);

import { localizePath } from "../i18n/ui.js";

// 作品ページへのリンク先を返す
export function projectHref(project, lang) {
  if (!project.ready) return `https://sayakoaida.com${project.path}`;
  return localizePath(project.path, lang);
}
