# sayakoaida.com 英語と日本語の試作

Framer の今のサイトを元に、Home と Fashion Connect を英語と日本語の両方で作った試作です。

## ページ

| 英語 | 日本語 |
| --- | --- |
| / | /ja/ |
| /works/fashion-connect | /ja/works/fashion-connect |

ほかの作品、Works、About、Contact はまだ移していないので、作品カードは今の Framer サイトにリンクしています。

## 応募用の2つの版

| 版 | 英語 | 日本語 |
| --- | --- | --- |
| UX用 | /ux/ | /ux/ja/ |
| グラフィック用 | /graphic/ | /graphic/ja/ |

紹介文、作品の順番と数、What I Can Do の違いは src/data/editions.js で管理しています。作品ページやデザインは共通なので、1か所直すと全部の版に反映されます。

## どこを編集すればいいか

| 変えたいもの | ファイル |
| --- | --- |
| ナビ、ボタン、トップページの文章 | src/i18n/ui.js |
| 作品一覧（タイトル、年、画像、トップに出すか） | src/data/projects.js |
| クライアントの声 | src/data/testimonials.js |
| Fashion Connect の文章と画像 | src/data/case-studies/fashion-connect.js |
| 色、文字の大きさ | src/styles/global.css |
| フォントの読み込み | src/layouts/Base.astro |

英語と日本語は同じファイルに `en:` と `ja:` で並べて書いてあるので、片方だけ直し忘れることが起きにくくなっています。
レイアウトは1つなので、デザインを変えると両方の言語に反映されます。

## Hitotabi の紹介動画

`public/videos/` に次の名前で置くと、ケーススタディの「01 / Problem」の前に自動で出ます。ファイルがない言語では、動画の場所ごと出ません。

| 言語 | ファイル |
| --- | --- |
| 英語 | public/videos/hitotabi-film-en.mp4 |
| 日本語 | public/videos/hitotabi-film-ja.mp4 |

`hitotabi` のページで自動で流すのは、軽くした `hitotabi-loop-en.mp4` と `hitotabi-loop-ja.mp4` です。上の表の元の動画は `hitotabi-full` で使います。

GitHub に置けるのは1つ100MBまでです。Web用に書き出したものを使ってください。
触れるモックアップは `public/prototypes/hitotabi/`、文章は `src/data/case-studies/hitotabi.js` です。

## 新しい作品を足すとき

1. src/data/projects.js に作品を1行足す
2. src/data/case-studies/ に文章ファイルを作る（fashion-connect.js をコピーして書き換える）
3. src/views/works/ にページの組み立てファイルを作る（FashionConnect.astro をコピーして、セクションの並びを作品に合わせる）
4. src/pages/works/ と src/pages/ja/works/ に、3行だけのページファイルを作る
5. projects.js でその作品を `ready: true` にする

セクションの部品は src/components/case/ にあります（画像2枚並び、画像と文章、概要など）。

## 手元で見る

Node.js を入れてから、このフォルダで次を実行します。

```
npm install
npm run dev
```

表示された http://localhost:4321 をブラウザで開くと確認できます。

## GitHub Pages で公開する

1. GitHub で新しいリポジトリを作り、このフォルダの中身をアップロードする
2. リポジトリの Settings > Pages で、Source を「GitHub Actions」にする
3. main ブランチに変更を送るたびに、自動でビルドされて公開されます
4. sayakoaida.com で公開するときは、Settings > Pages の Custom domain に入力し、ドメイン側の DNS を GitHub の案内どおりに設定する（Framer から切り替えるのは、全ページの移行が終わってから）

## 本番前にやること

- 画像：今は Framer のサーバーから読み込んでいます。Framer を解約する前に画像を public/images/ に保存し、src/i18n/ui.js の `img()` を書き換えてください
- フォント：見出しと名前は Romie、本文は PP Neue Montreal（どちらも public/fonts/ に同梱、ライセンス購入済み）。日本語の文字だけ Noto
- 日本語訳：すべてたたき台です。自分の言葉に直してください

## Hitotabi の2つのページ

- `/works/hitotabi`：サイト用に組み直した版（`src/views/works/Hitotabi.astro`）
- `/works/hitotabi-full`：Figma のレイアウトと文章をそのまま載せた版（`src/views/works/HitotabiFigma.astro`）。文章と大きさは `src/data/case-studies/hitotabi-figma/` の `en.json` と `ja.json`、動きは `src/styles/hitotabi-figma.css` と `src/components/case/FigmaNode.astro`。作品一覧にはまだ載せていないので、URL で開きます。
- 紹介動画を `public/videos/` に置くと、両方のページに出ます。
