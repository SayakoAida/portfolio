import { defineConfig } from "astro/config";

// 今は GitHub Pages の仮アドレス（sayakoaida.github.io/portfolio）で公開しています。
// sayakoaida.com に切り替えるときは、下の2行を
//   site: "https://sayakoaida.com",
//   base: "/",
// に書き換えてください。検索に出ない設定（noindex）は切り替え後もそのまま残ります。
export default defineConfig({
  site: "https://sayakoaida.github.io",
  base: "/portfolio",
});
